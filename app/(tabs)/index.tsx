import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const HeroSection = () => {
  const features = [
    {
      icon: "bed-outline",
      title: "ห้องพักหรู",
      desc: "ห้องพักระดับ 5 ดาว",
    },
    {
      icon: "water-outline",
      title: "สระว่ายน้ำ",
      desc: "Infinity Pool วิวทะเล",
    },
    {
      icon: "restaurant-outline",
      title: "อาหารชั้นเลิศ",
      desc: "เชฟระดับมิชลิน",
    },
    {
      icon: "sparkles-outline",
      title: "สปาพรีเมียม",
      desc: "ผ่อนคลายทุกประสาทสัมผัส",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Hero Section */}
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        }}
        style={styles.heroBackground}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          {/* Logo / Badge */}
          <View style={styles.logoBadge}>
            <Text style={styles.logoEmoji}>🏝️</Text>
          </View>

          <Text style={styles.welcomeText}>ยินดีต้อนรับสู่</Text>
          <Text style={styles.title}>Thanakorn Beach Resort</Text>
          <Text style={styles.subtitle}>
            พักผ่อนสุดหรูริมทะเล ประสบการณ์ที่คุณจะไม่ลืม
          </Text>

          {/* CTA Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton}>
              <Ionicons name="calendar-outline" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>จองห้องพัก</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton}>
              <Ionicons name="compass-outline" size={20} color="#fff" />
              <Text style={styles.secondaryButtonText}>สำรวจรีสอร์ท</Text>
            </TouchableOpacity>
          </View>

          {/* Scroll Indicator */}
          <View style={styles.scrollIndicator}>
            <Ionicons name="chevron-down" size={24} color="rgba(255,255,255,0.7)" />
          </View>
        </View>
      </ImageBackground>

      {/* Features Section */}
      <ScrollView
        style={styles.featuresScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>✨ สิ่งอำนวยความสะดวก</Text>
          <Text style={styles.sectionSubtitle}>
            มอบประสบการณ์ที่ดีที่สุดให้กับคุณ
          </Text>

          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <TouchableOpacity key={index} style={styles.featureCard} activeOpacity={0.8}>
                <View style={styles.featureIconContainer}>
                  <Ionicons
                    name={feature.icon as any}
                    size={28}
                    color="#0077B6"
                  />
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Stats Section */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>ห้องพัก</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4.9</Text>
              <Text style={styles.statLabel}>คะแนนรีวิว</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>10K+</Text>
              <Text style={styles.statLabel}>ลูกค้า</Text>
            </View>
          </View>

          {/* Contact Section */}
          <View style={styles.contactSection}>
            <Text style={styles.contactTitle}>📞 ติดต่อเรา</Text>
            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={18} color="#0077B6" />
              <Text style={styles.contactText}>+66 123 456 789</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={18} color="#0077B6" />
              <Text style={styles.contactText}>info@thanakit-resort.com</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="location-outline" size={18} color="#0077B6" />
              <Text style={styles.contactText}>หาดทรายขาว, ภูเก็ต, ประเทศไทย</Text>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 Thanakorn Beach Resort</Text>
            <Text style={styles.footerSubText}>ประสบการณ์พักผ่อนระดับพรีเมียม</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HeroSection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },
  heroBackground: {
    width: width,
    height: height * 0.65,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  heroContent: {
    alignItems: "center",
    paddingHorizontal: 25,
    zIndex: 1,
  },
  logoBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },
  logoEmoji: {
    fontSize: 40,
  },
  welcomeText: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    marginTop: 12,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 300,
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 30,
    gap: 12,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0077B6",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    gap: 8,
    shadowColor: "#0077B6",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    gap: 8,
  },
  secondaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  scrollIndicator: {
    marginTop: 40,
    opacity: 0.7,
  },
  featuresScroll: {
    flex: 1,
    marginTop: -20,
  },
  featuresSection: {
    backgroundColor: "#F0F4F8",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1A2530",
    textAlign: "center",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15,
  },
  featureCard: {
    backgroundColor: "#fff",
    width: (width - 55) / 2,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#0077B6",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 15,
    elevation: 3,
  },
  featureIconContainer: {
    backgroundColor: "#E8F4F8",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A2530",
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#0077B6",
    borderRadius: 20,
    padding: 25,
    marginTop: 25,
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  contactSection: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 25,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A2530",
    marginBottom: 15,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: "#444",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 25,
    marginTop: 15,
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
