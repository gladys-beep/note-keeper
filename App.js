
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@notekeeper_notes';
const COUNTER_KEY = '@notekeeper_total_dibuat';
const THEME_KEY = '@notekeeper_dark_mode';

const CATEGORIES = ['Kuliah', 'Pribadi', 'Pekerjaan', 'Lainnya'];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Kuliah');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [totalDibuat, setTotalDibuat] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [sorting, setSorting] = useState('Terbaru');
  const [isLoaded, setIsLoaded] = useState(false);

  // WARNA TEMA
  const warna = darkMode
    ? {
        background: '#121212',
        card: '#252525',
        text: '#FFFFFF',
        secondary: '#BBBBBB',
        input: '#333333',
        border: '#555555',
      }
    : {
        background: '#F4F6F8',
        card: '#FFFFFF',
        text: '#222222',
        secondary: '#666666',
        input: '#FFFFFF',
        border: '#DDDDDD',
      };

  // READ: MEMUAT DATA DARI STORAGE
  async function muatDariStorage() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data !== null) {
        const parsed = JSON.parse(data);

        const normalized = Array.isArray(parsed)
          ? parsed.map((item) => ({
              ...item,
              kategori: item.kategori || 'Lainnya',
              tanggal: item.tanggal || new Date().toISOString(),
              selesai: Boolean(item.selesai),
            }))
          : [];

        setNotes(normalized);

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(normalized)
        );
      }

      const counter = await AsyncStorage.getItem(COUNTER_KEY);

      if (counter !== null) {
        setTotalDibuat(Number(counter) || 0);
      }

      const theme = await AsyncStorage.getItem(THEME_KEY);

      if (theme !== null) {
        setDarkMode(theme === 'true');
      }
    } catch (error) {
      console.log('Gagal memuat data:', error);
      Alert.alert('Error', 'Gagal memuat catatan.');
    } finally {
      setIsLoaded(true);
    }
  }

  // LOAD SAAT APLIKASI DIBUKA
  useEffect(() => {
    muatDariStorage();
  }, []);

  // SAVE KE STORAGE
  async function simpanKeStorage(data) {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch (error) {
      console.log('Gagal menyimpan:', error);
      Alert.alert('Error', 'Catatan gagal disimpan.');
    }
  }

  // DARK MODE
  async function ubahTema(value) {
    setDarkMode(value);

    try {
      await AsyncStorage.setItem(
        THEME_KEY,
        value.toString()
      );
    } catch (error) {
      console.log('Gagal menyimpan tema:', error);
    }
  }

  // CREATE: TAMBAH CATATAN
  async function tambahCatatan() {
    if (!input.trim()) {
      Alert.alert(
        'Peringatan',
        'Catatan tidak boleh kosong!'
      );
      return;
    }

    if (!isLoaded) {
      Alert.alert('Tunggu', 'Data sedang dimuat.');
      return;
    }

    const catatanBaru = {
      id: Date.now().toString(),
      teks: input.trim(),
      selesai: false,
      kategori: category,
      tanggal: new Date().toISOString(),
    };

    const dataBaru = [catatanBaru, ...notes];

    setNotes(dataBaru);
    setInput('');

    await simpanKeStorage(dataBaru);

    const counterBaru = totalDibuat + 1;
    setTotalDibuat(counterBaru);

    try {
      await AsyncStorage.setItem(
        COUNTER_KEY,
        counterBaru.toString()
      );
    } catch (error) {
      console.log('Gagal menyimpan statistik:', error);
    }
  }

  // UPDATE: TANDAI SELESAI
  async function toggleSelesai(id) {
    const dataBaru = notes.map((item) =>
      item.id === id
        ? { ...item, selesai: !item.selesai }
        : item
    );

    setNotes(dataBaru);
    await simpanKeStorage(dataBaru);
  }

  // DELETE: HAPUS SATU CATATAN
  function hapusCatatan(id) {
    Alert.alert(
      'Hapus Catatan',
      'Yakin ingin menghapus catatan ini?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const dataBaru = notes.filter(
              (item) => item.id !== id
            );

            setNotes(dataBaru);
            await simpanKeStorage(dataBaru);
          },
        },
      ]
    );
  }

  // DELETE ALL: HAPUS SEMUA
  function hapusSemua() {
    if (notes.length === 0) {
      Alert.alert('Info', 'Belum ada catatan.');
      return;
    }

    Alert.alert(
      'Hapus Semua',
      'Yakin ingin menghapus semua catatan?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus Semua',
          style: 'destructive',
          onPress: async () => {
            setNotes([]);
            await simpanKeStorage([]);
          },
        },
      ]
    );
  }

  // FORMAT TANGGAL
  function formatTanggal(tanggal) {
    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) {
      return 'Tanggal tidak tersedia';
    }

    return date.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  // FILTER DAN SORTING CATATAN
  const filteredNotes = notes
    .filter((item) => {
      const cocokSearch = (item.teks || '')
        .toLowerCase()
        .includes(search.toLowerCase());

      const cocokKategori =
        categoryFilter === 'Semua' ||
        item.kategori === categoryFilter;

      // Jika memilih Selesai, hanya tampilkan catatan selesai
      const cocokStatus =
        sorting !== 'Selesai' || item.selesai === true;

      return cocokSearch && cocokKategori && cocokStatus;
    })
    .sort((a, b) => {
      if (sorting === 'A-Z') {
        return (a.teks || '').localeCompare(b.teks || '');
      }

      if (sorting === 'Selesai') {
        return 0;
      }

      return (
        new Date(b.tanggal).getTime() -
        new Date(a.tanggal).getTime()
      );
    });

  // STATISTIK
  const totalSelesai = notes.filter(
    (item) => item.selesai
  ).length;

  // TAMPILAN SATU CATATAN
  function renderNote({ item }) {
    return (
      <View
        style={[
          styles.noteCard,
          { backgroundColor: warna.card },
        ]}
      >
        <TouchableOpacity
          style={styles.noteContent}
          onPress={() => toggleSelesai(item.id)}
        >
          <Text
            style={[
              styles.noteText,
              { color: warna.text },
              item.selesai && styles.completedText,
            ]}
          >
            {item.teks}
          </Text>

          <Text style={{ color: warna.secondary }}>
            Kategori: {item.kategori || 'Lainnya'}
          </Text>

          <Text style={{ color: warna.secondary }}>
            {formatTanggal(item.tanggal)}
          </Text>

          <Text style={styles.statusText}>
            {item.selesai
              ? '✓ Selesai'
              : '○ Belum selesai'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => hapusCatatan(item.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // TAMPILAN UTAMA
  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: warna.background },
      ]}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: warna.text }]}>
          📝 NoteKeeper
        </Text>

        <Text style={{ color: warna.secondary }}>
          Aplikasi pencatat dengan penyimpanan permanen
        </Text>

        {/* DARK MODE */}
        <View style={styles.themeRow}>
          <Text style={{ color: warna.text }}>
            🌙 Dark Mode
          </Text>

          <Switch
            value={darkMode}
            onValueChange={ubahTema}
          />
        </View>

        {/* STATISTIK */}
        <View
          style={[
            styles.statsCard,
            { backgroundColor: warna.card },
          ]}
        >
          <Text style={{ color: warna.text }}>
            Total dibuat: {totalDibuat}
          </Text>

          <Text style={{ color: warna.text }}>
            Total catatan: {notes.length}
          </Text>

          <Text style={{ color: warna.text }}>
            Selesai: {totalSelesai}
          </Text>
        </View>

        {/* INPUT CATATAN */}
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: warna.input,
              color: warna.text,
              borderColor: warna.border,
            },
          ]}
          placeholder="Tulis catatan baru..."
          placeholderTextColor={warna.secondary}
          value={input}
          onChangeText={setInput}
          multiline
        />

        {/* PILIH KATEGORI */}
        <Text style={[styles.sectionTitle, { color: warna.text }]}>
          Pilih kategori:
        </Text>

        <View style={styles.categoryRow}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.selectedButton,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* TOMBOL TAMBAH */}
        <TouchableOpacity
          style={[
            styles.addButton,
            !isLoaded && { opacity: 0.5 },
          ]}
          onPress={tambahCatatan}
          disabled={!isLoaded}
        >
          <Text style={styles.buttonText}>
            {isLoaded ? '+ Tambah Catatan' : 'Memuat data...'}
          </Text>
        </TouchableOpacity>

        {/* PENCARIAN */}
        <View
          style={[
            styles.searchRow,
            {
              backgroundColor: warna.input,
              borderColor: warna.border,
            },
          ]}
        >
          <Text style={{ fontSize: 18, marginRight: 8 }}>
            🔍
          </Text>

          <TextInput
            style={[
              styles.searchInput,
              { color: warna.text },
            ]}
            placeholder="Cari catatan..."
            placeholderTextColor={warna.secondary}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* FILTER KATEGORI */}
        <Text style={[styles.sectionTitle, { color: warna.text }]}>
          Filter kategori:
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {['Semua', ...CATEGORIES].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                categoryFilter === item && styles.selectedButton,
              ]}
              onPress={() => setCategoryFilter(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* SORTING */}
        <Text style={[styles.sectionTitle, { color: warna.text }]}>
          Urutkan catatan:
        </Text>

        <View style={styles.categoryRow}>
          {['Terbaru', 'A-Z', 'Selesai'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                sorting === item && styles.selectedButton,
              ]}
              onPress={() => setSorting(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* DAFTAR CATATAN */}
        <Text style={[styles.sectionTitle, { color: warna.text }]}>
          Daftar Catatan
        </Text>

        {!isLoaded ? (
          <Text style={{ color: warna.secondary }}>
            Sedang memuat catatan...
          </Text>
        ) : (
          <FlatList
            data={filteredNotes}
            renderItem={renderNote}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text
                style={[
                  styles.emptyText,
                  { color: warna.secondary },
                ]}
              >
                Belum ada catatan.
              </Text>
            }
          />
        )}

        {/* HAPUS SEMUA */}
        <TouchableOpacity
          style={styles.deleteAllButton}
          onPress={hapusSemua}
        >
          <Text style={styles.buttonText}>
            🗑️ Hapus Semua Catatan
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// STYLE
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  statsCard: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    gap: 5,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    marginBottom: 10,
    minHeight: 48,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    backgroundColor: '#777777',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 7,
    marginRight: 6,
    marginBottom: 6,
  },
  selectedButton: {
    backgroundColor: '#2563EB',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#16A34A',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 15,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  noteContent: {
    flex: 1,
    gap: 5,
  },
  noteText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  statusText: {
    color: '#16A34A',
    fontSize: 12,
    marginTop: 3,
  },
  deleteButton: {
    padding: 10,
  },
  deleteText: {
    fontSize: 20,
  },
  emptyText: {
    textAlign: 'center',
    marginVertical: 20,
  },
  deleteAllButton: {
    backgroundColor: '#DC2626',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
});