import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const Explore = () => {
  const resorts = [
    {
      id: 1,
      name: "Deluxe Sea View",
      description: "วิวทะเลแบบพาโนรามา ห้องพักหรูหรา",
      price: 3500,
      originalPrice: 4500,
      rating: 4.9,
      reviews: 128,
      image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb21043",
      amenities: ["wifi", "restaurant", "water"],
    },
    {
      id: 2,
      name: "Garden Villa",
      description: "บรรยากาศร่มรื่น ล้อมรอบด้วยธรรมชาติ",
      price: 2900,
      originalPrice: 3500,
      rating: 4.7,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      amenities: ["wifi", "leaf", "cafe"],
    },
    {
      id: 3,
      name: "Pool Access Suite",
      description: "เข้าถึงสระว่ายน้ำส่วนตัวได้ทันที",
      price: 4200,
      originalPrice: 5200,
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      amenities: ["wifi", "water", "fitness"],
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={`full-${i}`} name="star" size={14} color="#FFD700" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={14} color="#FFD700" />
      );
    }
    return stars;
  };

  const getAmenityIcon = (amenity: string) => {
    const icons: { [key: string]: string } = {
      wifi: "wifi",
      restaurant: "restaurant",
      water: "water",
      leaf: "leaf",
      cafe: "cafe",
      fitness: "fitness",
    };
    return icons[amenity] || "ellipse";
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header Section */}
      <View style={styles.headerGradient}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="menu" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.welcomeText}>ยินดีต้อนรับสู่</Text>
          <Text style={styles.header}>🏝️ Thanakorn Beach Resort</Text>
          <Text style={styles.subHeaderTop}>
            พักผ่อนสุดหรูริมทะเล ประสบการณ์ที่คุณจะไม่ลืม
          </Text>

          {/* Search Bar */}
          <TouchableOpacity style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#666" />
            <Text style={styles.searchPlaceholder}>ค้นหาห้องพัก...</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Banner */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            }}
            style={styles.banner}
          />
          <View style={styles.bannerOverlay}>
            <View style={styles.bannerContent}>
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>🔥 ข้อเสนอพิเศษ</Text>
              </View>
              <Text style={styles.bannerTitle}>ส่วนลดสูงสุด 30%</Text>
              <Text style={styles.bannerSubtitle}>
                สำหรับการจองล่วงหน้า 7 วัน
              </Text>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🛏️ ห้องพักแนะนำ</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>ดูทั้งหมด →</Text>
          </TouchableOpacity>
        </View>

        {/* Room Cards */}
        {resorts.map((room) => (
          <TouchableOpacity key={room.id} style={styles.card} activeOpacity={0.9}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: room.image }} style={styles.cardImage} />

              {/* Discount Badge */}
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  ลด {Math.round(((room.originalPrice - room.price) / room.originalPrice) * 100)}%
                </Text>
              </View>

              {/* Favorite Button */}
              <TouchableOpacity style={styles.favoriteButton}>
                <Ionicons name="heart-outline" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{room.name}</Text>
                <View style={styles.ratingContainer}>
                  <View style={styles.starsContainer}>{renderStars(room.rating)}</View>
                  <Text style={styles.ratingText}>{room.rating}</Text>
                  <Text style={styles.reviewsText}>({room.reviews})</Text>
                </View>
              </View>

              <Text style={styles.cardDescription}>{room.description}</Text>

              {/* Amenities */}
              <View style={styles.amenitiesContainer}>
                {room.amenities.map((amenity, index) => (
                  <View key={index} style={styles.amenityItem}>
                    <Ionicons
                      name={getAmenityIcon(amenity) as any}
                      size={16}
                      color="#0077B6"
                    />
                  </View>
                ))}
              </View>

              <View style={styles.priceRow}>
                <View style={styles.priceContainer}>
                  <Text style={styles.originalPrice}>
                    ฿{room.originalPrice.toLocaleString()}
                  </Text>
                  <Text style={styles.cardPrice}>
                    ฿{room.price.toLocaleString()}
                    <Text style={styles.perNight}> / คืน</Text>
                  </Text>
                </View>

                <TouchableOpacity style={styles.bookButton}>
                  <View style={styles.bookButtonGradient}>
                    <Text style={styles.bookText}>จองเลย</Text>
                    <Ionicons name="arrow-forward" size={16} color="#fff" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Thanakorn Beach Resort</Text>
          <Text style={styles.footerSubText}>ประสบการณ์พักผ่อนระดับพรีเมียม</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },
  headerGradient: {
    paddingTop: 50,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: "#0077B6",
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  menuButton: {
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
  },
  notificationButton: {
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#FF6B6B",
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  welcomeText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },
  subHeaderTop: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  searchPlaceholder: {
    color: "#999",
    marginLeft: 10,
    fontSize: 15,
  },
  scrollContainer: {
    flex: 1,
    marginTop: -10,
  },
  bannerContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 15,
    elevation: 8,
  },
  banner: {
    width: "100%",
    height: 180,
  },
  bannerOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    justifyContent: "flex-end",
    padding: 15,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  bannerContent: {
    alignItems: "flex-start",
  },
  badgeContainer: {
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 8,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  bannerSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A2530",
  },
  seeAll: {
    color: "#0077B6",
    fontSize: 14,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#0077B6",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 5,
    overflow: "hidden",
  },
  imageContainer: {
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: 180,
  },
  discountBadge: {
    position: "absolute",
    top: 15,
    left: 15,
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  discountText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  favoriteButton: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 20,
  },
  cardContent: {
    padding: 18,
  },
  cardHeader: {
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A2530",
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  starsContainer: {
    flexDirection: "row",
    marginRight: 5,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1A2530",
    marginRight: 3,
  },
  reviewsText: {
    fontSize: 12,
    color: "#888",
  },
  cardDescription: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
    lineHeight: 20,
  },
  amenitiesContainer: {
    flexDirection: "row",
    marginBottom: 15,
  },
  amenityItem: {
    backgroundColor: "#E8F4F8",
    padding: 8,
    borderRadius: 10,
    marginRight: 10,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingTop: 15,
  },
  priceContainer: {
    flexDirection: "column",
  },
  originalPrice: {
    fontSize: 13,
    color: "#999",
    textDecorationLine: "line-through",
  },
  cardPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0077B6",
  },
  perNight: {
    fontSize: 13,
    fontWeight: "normal",
    color: "#666",
  },
  bookButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  bookButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#0077B6",
    borderRadius: 12,
  },
  bookText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
    marginRight: 5,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 30,
    marginTop: 10,
  },
  footerText: {
    color: "#888",
    fontSize: 13,
  },
  footerSubText: {
    color: "#aaa",
    fontSize: 11,
    marginTop: 3,
  },
});
