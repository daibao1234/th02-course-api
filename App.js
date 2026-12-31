
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  ActivityIndicator,
  StatusBar,
  RefreshControl,
  useWindowDimensions,
  Modal,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const COLORS = {
  background: '#10141F',
  surface: '#1B2231',
  card: '#222B3D',
  primary: '#A78BFA',
  text: '#F4F4F8',
  muted: '#929BAD',
  success: '#4ADE80',
  danger: '#FB7185',
};

const courseInfo = [
  {
    title: 'Lập trình JavaScript cơ bản',
    description:
      'Làm quen với biến, kiểu dữ liệu, hàm và các cấu trúc điều khiển trong JavaScript.',
    category: 'LẬP TRÌNH',
    icon: 'code-slash',
    color: '#A78BFA',
  },
  {
    title: 'Thiết kế và quản lý cơ sở dữ liệu',
    description:
      'Tìm hiểu cách xây dựng bảng, truy vấn SQL và quản lý dữ liệu.',
    category: 'CƠ SỞ DỮ LIỆU',
    icon: 'server',
    color: '#38BDF8',
  },
  {
    title: 'Thiết kế giao diện người dùng',
    description:
      'Học nguyên tắc bố cục, màu sắc và thiết kế giao diện ứng dụng.',
    category: 'THIẾT KẾ',
    icon: 'color-palette',
    color: '#FBBF24',
  },
  {
    title: 'Phát triển ứng dụng di động',
    description:
      'Xây dựng ứng dụng Android và React Native với các thành phần giao diện.',
    category: 'DI ĐỘNG',
    icon: 'phone-portrait',
    color: '#4ADE80',
  },
  {
    title: 'Lập trình Web với NodeJS',
    description:
      'Xây dựng máy chủ, API và ứng dụng Web bằng NodeJS và Express.',
    category: 'LẬP TRÌNH WEB',
    icon: 'globe-outline',
    color: '#FB923C',
  },
  {
    title: 'Phân tích và thiết kế hệ thống',
    description:
      'Tìm hiểu quy trình phân tích yêu cầu và thiết kế hệ thống phần mềm.',
    category: 'PHÂN TÍCH',
    icon: 'git-network-outline',
    color: '#F472B6',
  },
  {
    title: 'Lập trình Python',
    description:
      'Thực hành Python với biến, vòng lặp, hàm và xử lý dữ liệu.',
    category: 'LẬP TRÌNH',
    icon: 'terminal-outline',
    color: '#60A5FA',
  },
  {
    title: 'Mạng máy tính căn bản',
    description:
      'Tìm hiểu mô hình mạng, địa chỉ IP và cách cấu hình kết nối.',
    category: 'MẠNG MÁY TÍNH',
    icon: 'wifi-outline',
    color: '#34D399',
  },
  {
    title: 'Kiểm thử phần mềm',
    description:
      'Tìm hiểu cách kiểm tra chức năng và phát hiện lỗi trong ứng dụng.',
    category: 'KIỂM THỬ',
    icon: 'bug-outline',
    color: '#F87171',
  },
  {
    title: 'An toàn thông tin',
    description:
      'Tìm hiểu bảo mật dữ liệu, tài khoản và các nguyên tắc an toàn mạng.',
    category: 'BẢO MẬT',
    icon: 'shield-checkmark-outline',
    color: '#C084FC',
  },
];

export default function App() {
  const { width } = useWindowDimensions();

  const isSmall = width < 600;
  const contentWidth = Math.min(width, 850);

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Lấy dữ liệu từ REST API
  const fetchCourses = useCallback(async () => {
    setError('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Lỗi kết nối máy chủ');
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Dữ liệu API không hợp lệ');
      }

      const formattedCourses = data
        .slice(0, 10)
        .map((item, index) => ({
          id: String(item.id),
          ...courseInfo[index],
        }));

      setCourses(formattedCourses);
    } catch (err) {
      setError(
        'Không thể tải danh sách khóa học. Vui lòng kiểm tra Internet và thử lại.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Tìm kiếm khóa học
  const filteredCourses = courses.filter((course) =>
    `${course.title} ${course.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  // Tải lại dữ liệu
  const reload = () => {
    if (loading) return;

    setLoading(true);
    fetchCourses();
  };

  // Thẻ khóa học có thể nhấn để xem chi tiết
  const renderCourse = ({ item, index }) => (
    <Pressable
      style={({ pressed }) => [
        styles.courseCard,
        pressed && styles.cardPressed,
      ]}
      onPress={() => setSelectedCourse(item)}
    >
      <View style={styles.cardTop}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: item.color + '22' },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={23}
            color={item.color}
          />
        </View>

        <Text style={[styles.category, { color: item.color }]}>
          {item.category}
        </Text>

        <View style={styles.numberBox}>
          <Text style={styles.numberText}>
            {String(index + 1).padStart(2, '0')}
          </Text>
        </View>
      </View>

      <Text style={styles.courseTitle}>{item.title}</Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

      <View style={styles.divider} />

      <View style={styles.cardBottom}>
        <View style={styles.metaItem}>
          <Ionicons
            name="time-outline"
            size={15}
            color={COLORS.muted}
          />
          <Text style={styles.metaText}>
            {4 + (Number(item.id) % 5)} tuần
          </Text>
        </View>

        <View style={styles.metaItem}>
          <Ionicons
            name="book-outline"
            size={15}
            color={COLORS.muted}
          />
          <Text style={styles.metaText}>
            {8 + (Number(item.id) % 12)} bài học
          </Text>
        </View>

        <View style={styles.detailHint}>
          <Text style={styles.detailHintText}>
            Xem chi tiết
          </Text>
          <Ionicons
            name="arrow-forward"
            size={14}
            color={COLORS.primary}
          />
        </View>
      </View>
    </Pressable>
  );

  // Phần đầu danh sách
  const Header = () => (
    <View style={{ width: '100%' }}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>
            NỀN TẢNG HỌC TẬP
          </Text>

          <Text
            style={[
              styles.heading,
              { fontSize: isSmall ? 32 : 40 },
            ]}
          >
            Khóa học
            <Text style={{ color: COLORS.primary }}>.</Text>
          </Text>

          <Text style={styles.subheading}>
            Khám phá kiến thức mới mỗi ngày.
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="school-outline"
            size={28}
            color={COLORS.primary}
          />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {courses.length}
          </Text>
          <Text style={styles.statLabel}>
            KHÓA HỌC
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text
            style={[
              styles.statValue,
              {
                color: error
                  ? COLORS.danger
                  : COLORS.success,
              },
            ]}
          >
            {loading ? '...' : error ? 'LỖI' : 'OK'}
          </Text>

          <Text style={styles.statLabel}>
            KẾT NỐI API
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {filteredCourses.length}
          </Text>

          <Text style={styles.statLabel}>
            KẾT QUẢ
          </Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Danh sách khóa học
        </Text>

        <Pressable
          style={styles.reloadButton}
          onPress={reload}
          disabled={loading}
        >
          <Ionicons
            name="refresh"
            size={17}
            color={COLORS.primary}
          />

          <Text style={styles.reloadText}>
            Tải lại
          </Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Ionicons
          name="search-outline"
          size={20}
          color={COLORS.muted}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Tìm tên khóa học..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <Ionicons
              name="close-circle"
              size={19}
              color={COLORS.muted}
            />
          </Pressable>
        )}
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Ionicons
            name="cloud-offline-outline"
            size={30}
            color={COLORS.danger}
          />

          <Text style={styles.errorTitle}>
            Kết nối thất bại
          </Text>

          <Text style={styles.errorText}>
            {error}
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={reload}
          >
            <Ionicons
              name="refresh"
              size={17}
              color={COLORS.background}
            />

            <Text style={styles.retryText}>
              Thử kết nối lại
            </Text>
          </Pressable>
        </View>
      ) : null}

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />

          <Text style={styles.loadingText}>
            Đang tải danh sách khóa học...
          </Text>
        </View>
      )}

      {!loading && !error && (
        <View style={styles.connectionRow}>
          <View style={styles.onlineDot} />

          <Text style={styles.connectionText}>
            Đã kết nối và tải dữ liệu thành công
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      {/* MODAL CHI TIẾT KHÓA HỌC */}
      <Modal
        visible={selectedCourse !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedCourse(null)}
      >
        <View style={styles.modalOverlay}>
          {selectedCourse && (
            <View style={styles.detailModal}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.modalContent}
              >
                <View style={styles.modalHeader}>
                  <Text style={styles.modalLabel}>
                    CHI TIẾT KHÓA HỌC
                  </Text>

                  <Pressable
                    onPress={() => setSelectedCourse(null)}
                  >
                    <Ionicons
                      name="close-circle"
                      size={28}
                      color={COLORS.muted}
                    />
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.detailIcon,
                    {
                      backgroundColor:
                        selectedCourse.color + '22',
                    },
                  ]}
                >
                  <Ionicons
                    name={selectedCourse.icon}
                    size={35}
                    color={selectedCourse.color}
                  />
                </View>

                <Text
                  style={[
                    styles.detailCategory,
                    { color: selectedCourse.color },
                  ]}
                >
                  {selectedCourse.category}
                </Text>

                <Text style={styles.detailTitle}>
                  {selectedCourse.title}
                </Text>

                <Text style={styles.detailDescription}>
                  {selectedCourse.description}
                </Text>

                <View style={styles.detailInfo}>
                  <View style={styles.detailInfoItem}>
                    <Ionicons
                      name="time-outline"
                      size={21}
                      color={COLORS.primary}
                    />

                    <Text style={styles.detailInfoLabel}>
                      Thời lượng
                    </Text>

                    <Text style={styles.detailInfoValue}>
                      {4 +
                        (Number(selectedCourse.id) % 5)}{' '}
                      tuần
                    </Text>
                  </View>

                  <View style={styles.detailInfoItem}>
                    <Ionicons
                      name="book-outline"
                      size={21}
                      color={COLORS.primary}
                    />

                    <Text style={styles.detailInfoLabel}>
                      Nội dung
                    </Text>

                    <Text style={styles.detailInfoValue}>
                      {8 +
                        (Number(selectedCourse.id) % 12)}{' '}
                      bài học
                    </Text>
                  </View>
                </View>

                <View style={styles.detailNote}>
                  <Ionicons
                    name="information-circle-outline"
                    size={19}
                    color={COLORS.primary}
                  />

                  <Text style={styles.detailNoteText}>
                    Đây là thông tin giới thiệu khóa học
                    trong ứng dụng thực hành.
                  </Text>
                </View>

                <Pressable
                  style={styles.closeButton}
                  onPress={() => setSelectedCourse(null)}
                >
                  <Text style={styles.closeButtonText}>
                    Đóng chi tiết
                  </Text>
                </Pressable>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>

      {/* DANH SÁCH KHÓA HỌC */}
      <FlatList
        style={{ width: '100%' }}
        data={loading || error ? [] : filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={renderCourse}
        ListHeaderComponent={Header}
        contentContainerStyle={{
          width: '100%',
          maxWidth: contentWidth,
          alignSelf: 'center',
          paddingHorizontal: isSmall ? 16 : 28,
          paddingTop: isSmall ? 22 : 35,
          paddingBottom: 35,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchCourses();
            }}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View style={styles.emptyBox}>
              <Ionicons
                name="search-outline"
                size={35}
                color={COLORS.muted}
              />

              <Text style={styles.emptyTitle}>
                Không tìm thấy khóa học
              </Text>

              <Text style={styles.emptyText}>
                Hãy thử nhập từ khóa khác.
              </Text>
            </View>
          ) : null
        }
        ListFooterComponent={
          <Text style={styles.footer}>
            DANH SÁCH KHÓA HỌC • REST API
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    gap: 12,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 7,
  },

  heading: {
    color: COLORS.text,
    fontWeight: '900',
    letterSpacing: -1.5,
  },

  subheading: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
  },

  headerIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#A78BFA18',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#A78BFA40',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  statCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#30394B',
  },

  statValue: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 5,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    gap: 8,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '800',
    flexShrink: 1,
  },

  reloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 7,
  },

  reloadText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,
    borderWidth: 1,
    borderColor: '#30394B',
    marginBottom: 18,
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    color: COLORS.text,
    fontSize: 13,
  },

  connectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 15,
    flexWrap: 'wrap',
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.success,
  },

  connectionText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '600',
  },

  courseCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#30394B',
  },

  cardPressed: {
    opacity: 0.78,
    borderColor: COLORS.primary,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  iconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  category: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.7,
    flex: 1,
  },

  numberBox: {
    backgroundColor: COLORS.card,
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  numberText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
  },

  courseTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 24,
    marginBottom: 7,
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
  },

  divider: {
    height: 1,
    backgroundColor: '#30394B',
    marginVertical: 14,
  },

  cardBottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
  },

  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  metaText: {
    color: COLORS.muted,
    fontSize: 11,
  },

  detailHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginLeft: 'auto',
  },

  detailHintText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
  },

  loadingBox: {
    alignItems: 'center',
    padding: 30,
    gap: 12,
  },

  loadingText: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
  },

  errorBox: {
    backgroundColor: '#FB718515',
    borderWidth: 1,
    borderColor: '#FB718550',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 18,
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 10,
  },

  errorText: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },

  retryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
  },

  retryText: {
    color: COLORS.background,
    fontSize: 12,
    fontWeight: '800',
  },

  emptyBox: {
    alignItems: 'center',
    padding: 30,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
  },

  footer: {
    color: '#596273',
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 20,
  },

  // Modal chi tiết khóa học
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000BB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  detailModal: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '85%',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#414B60',
    overflow: 'hidden',
  },

  modalContent: {
    padding: 22,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  modalLabel: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },

  detailIcon: {
    width: 65,
    height: 65,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  detailCategory: {
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 8,
  },

  detailTitle: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 31,
    marginBottom: 12,
  },

  detailDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 22,
  },

  detailInfo: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 25,
    marginBottom: 20,
  },

  detailInfoItem: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 13,
    padding: 13,
    gap: 7,
  },

  detailInfoLabel: {
    color: COLORS.muted,
    fontSize: 11,
  },

  detailInfoValue: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },

  detailNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    backgroundColor: '#A78BFA12',
    borderRadius: 12,
    padding: 13,
    marginBottom: 20,
  },

  detailNoteText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
  },

  closeButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },

  closeButtonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
  },
});
