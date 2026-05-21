import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, Dimensions, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SHAPES = [
  { size: 60, color: '#FF6B35', startX: 20, startY: 80, delay: 0 },
  { size: 40, color: '#FFD93D', startX: width - 70, startY: 120, delay: 500 },
  { size: 80, color: '#1DAA8E', startX: 40, startY: height * 0.4, delay: 1000 },
  { size: 35, color: '#FF4D6D', startX: width - 60, startY: height * 0.35, delay: 200 },
  { size: 55, color: '#FFD93D', startX: width * 0.4, startY: 60, delay: 700 },
  { size: 45, color: '#3DBDE8', startX: 10, startY: height * 0.65, delay: 300 },
  { size: 65, color: '#FF6B35', startX: width - 80, startY: height * 0.6, delay: 900 },
  { size: 30, color: '#1DAA8E', startX: width * 0.6, startY: height * 0.75, delay: 400 },
];

const STEPS = [
  { emoji: '🚿', title: 'Shower', desc: 'Cleanse the negative energy', color: '#FF6B35' },
  { emoji: '☕', title: 'Herbal Tea', desc: 'Soothe from within', color: '#FFD93D' },
  { emoji: '📖', title: 'Read One Page', desc: 'Focus your mind', color: '#1DAA8E' },
  { emoji: '🎵', title: 'High Energy Music', desc: 'Release endorphins', color: '#3DBDE8' },
  { emoji: '😂', title: 'Funny Videos', desc: 'Laugh it out', color: '#FF4D6D' },
  { emoji: '😢', title: 'Emotional Videos', desc: 'Let the energy out', color: '#FF6B35' },
  { emoji: '🏔️', title: 'Beautiful Images', desc: 'Feed your mind beauty', color: '#1DAA8E' },
  { emoji: '🏃', title: '15 Min Exercise', desc: 'Move your body', color: '#FFD93D' },
  { emoji: '🎨', title: 'Create Something', desc: 'Express yourself', color: '#FF4D6D' },
  { emoji: '🆘', title: 'Alert Support Crew', desc: 'You are not alone', color: '#FF6B35' },
  { emoji: '📚', title: 'Read Biographies', desc: 'Find inspiration', color: '#3DBDE8' },
  { emoji: '📞', title: 'Call Lifeline', desc: 'Professional support', color: '#1DAA8E' },
  { emoji: '🏥', title: 'See Your GP', desc: 'Get a mental health plan', color: '#FF4D6D' },
  { emoji: '🧠', title: 'Start Counselling', desc: 'Talk to a psychologist', color: '#FFD93D' },
  { emoji: '💊', title: 'See Psychiatrist', desc: 'Consider medication', color: '#FF6B35' },
  { emoji: '🔄', title: 'Regular Follow-Up', desc: 'Lifelong attention', color: '#1DAA8E' },
];

const QUOTES = [
  { text: 'It does not matter how slowly you go, so long as you do not stop.', author: 'Confucius' },
  { text: 'You are never too old to set another goal or to dream a new dream.', author: 'C.S. Lewis' },
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'Believe you can and you are halfway there.', author: 'Theodore Roosevelt' },
];

function FloatingShape(props) {
  const { size, color, startX, startY, delay } = props;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0.15)).current;

  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(translateY, { toValue: -30, duration: 3000 + delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 3000 + delay, useNativeDriver: true }),
    ])).start();
    Animated.loop(
      Animated.timing(rotate, { toValue: 1, duration: 8000 + delay, useNativeDriver: true })
    ).start();
    Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 0.35, duration: 2000, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.1, duration: 2000, useNativeDriver: true }),
    ])).start();
  }, []);

  const rotateInterp = rotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <Animated.View style={{
      position: 'absolute', left: startX, top: startY,
      width: size, height: size,
      transform: [{ translateY: translateY }, { rotate: rotateInterp }],
      opacity: opacity,
    }}>
      <View style={{ width: size, height: size, backgroundColor: color, borderRadius: size * 0.15 }} />
    </Animated.View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [activeStep, setActiveStep] = useState(0);
  const [quoteIdx] = useState(Math.floor(Math.random() * QUOTES.length));
  const fadeAnim = useRef(new Animated.Value(1)).current;

  function goTo(s) {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    setScreen(s);
  }

  if (screen === 'home') {
    return (
      <LinearGradient colors={['#1A1A2E', '#2D1B4E', '#1A0A2E']} style={styles.container}>
        {SHAPES.map(function(s, i) {
          return <FloatingShape key={i} size={s.size} color={s.color} startX={s.startX} startY={s.startY} delay={s.delay} />;
        })}
        <Animated.View style={[styles.center, { opacity: fadeAnim }]}>
          <Text style={styles.badge}>🌟 YOUR MENTAL HEALTH COMPANION</Text>
          <Text style={styles.logo}>Snap<Text style={{ color: '#FF6B35' }}>Out</Text></Text>
          <Text style={styles.tagline}>Break free from{'\n'}the dark cloud</Text>
          <Text style={styles.sub}>Step-by-step guidance at the push of a button. One small action at a time.</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={function() { goTo('steps'); }}>
            <Text style={styles.primaryBtnText}>🚀 Start My Journey</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Learn More</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.donateBtn} onPress={() => Linking.openURL('https://buymeacoffee.com/agillsonc')}>
            <Text style={styles.donateBtnText}>☕ Buy Me a Coffee</Text>
          </TouchableOpacity>
          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>"{QUOTES[quoteIdx].text}"</Text>
            <Text style={styles.quoteAuthor}>— {QUOTES[quoteIdx].author}</Text>
          </View>
        </Animated.View>
      </LinearGradient>
    );
  }

  if (screen === 'steps') {
    return (
      <LinearGradient colors={['#1A1A2E', '#2D1B4E']} style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={function() { goTo('home'); }}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your 16 Steps</Text>
          <View style={{ width: 50 }} />
        </View>
        <ScrollView contentContainerStyle={styles.stepsList}>
          {STEPS.map(function(step, i) {
            return (
              <TouchableOpacity
                key={i}
                style={[styles.stepCard, { borderLeftColor: step.color }]}
                onPress={function() { setActiveStep(i); goTo('step'); }}
              >
                <Text style={styles.stepEmoji}>{step.emoji}</Text>
                <View style={styles.stepInfo}>
                  <Text style={styles.stepNum}>STEP {i + 1}</Text>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDesc}>{step.desc}</Text>
                </View>
                <Text style={{ color: step.color, fontSize: 20 }}>›</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </LinearGradient>
    );
  }

  var step = STEPS[activeStep];
  return (
    <LinearGradient colors={['#1A1A2E', '#2D1B4E']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={function() { goTo('steps'); }}>
          <Text style={styles.back}>← Steps</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Step {activeStep + 1} of 16</Text>
        <View style={{ width: 50 }} />
      </View>
      <Animated.View style={[styles.center, { opacity: fadeAnim, paddingHorizontal: 24 }]}>
        <View style={[styles.stepCircle, { backgroundColor: step.color + '22', borderColor: step.color }]}>
          <Text style={{ fontSize: 72 }}>{step.emoji}</Text>
        </View>
        <Text style={styles.stepScreenTitle}>{step.title}</Text>
        <Text style={styles.stepScreenDesc}>{step.desc}</Text>
        {activeStep === 9 && (
          <TouchableOpacity style={styles.sosBtn}>
            <Text style={styles.sosBtnText}>🆘 Alert My Support Crew</Text>
          </TouchableOpacity>
        )}
        {activeStep === 11 && (
          <TouchableOpacity style={styles.lifelineBtn}>
            <Text style={styles.lifelineBtnText}>📞 Call Lifeline: 13 11 14</Text>
          </TouchableOpacity>
        )}
        <View style={styles.stepNav}>
          <TouchableOpacity
            style={[styles.navBtn, activeStep === 0 && styles.navBtnDisabled]}
            onPress={function() { if (activeStep > 0) setActiveStep(activeStep - 1); }}
          >
            <Text style={styles.navBtnText}>← Prev</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: step.color }]}
            onPress={function() {
              if (activeStep < STEPS.length - 1) setActiveStep(activeStep + 1);
              else goTo('steps');
            }}
          >
            <Text style={[styles.navBtnText, { color: '#fff' }]}>
              {activeStep < STEPS.length - 1 ? 'Next →' : 'Done ✓'}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.dots}>
          {STEPS.map(function(_, i) {
            return <View key={i} style={[styles.dot, i === activeStep && { backgroundColor: step.color, width: 20 }]} />;
          })}
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  badge: { color: '#FFD93D', fontSize: 10, letterSpacing: 1.5, marginBottom: 12, opacity: 0.85 },
  logo: { fontWeight: '800', fontSize: 48, color: '#FFD93D', letterSpacing: -1, marginBottom: 8 },
  tagline: { fontSize: 32, fontWeight: '800', color: '#fff', textAlign: 'center', lineHeight: 38, marginBottom: 16 },
  sub: { fontSize: 15, color: 'rgba(255,255,255,0.6)', textAlign: 'center', lineHeight: 22, marginBottom: 28, paddingHorizontal: 32 },
  primaryBtn: { backgroundColor: '#FF6B35', paddingVertical: 16, paddingHorizontal: 40, borderRadius: 50, marginBottom: 14 },
  primaryBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  secondaryBtn: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', paddingVertical: 14, paddingHorizontal: 36, borderRadius: 50, marginBottom: 14 },
  donateBtn: { borderWidth: 1, borderColor: '#FFD93D', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 50, marginBottom: 24 },
  donateBtnText: { color: '#FFD93D', fontSize: 14, fontWeight: '600' },
  secondaryBtnText: { color: 'rgba(255,255,255,0.75)', fontSize: 15 },
  quoteBox: { marginTop: 8, paddingHorizontal: 24, paddingVertical: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, borderLeftWidth: 3, borderLeftColor: '#FFD93D', marginHorizontal: 24 },
  quoteText: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontStyle: 'italic', lineHeight: 20, textAlign: 'center' },
  quoteAuthor: { color: '#FFD93D', fontSize: 11, marginTop: 6, textAlign: 'center', opacity: 0.8 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16 },
  back: { color: '#FFD93D', fontSize: 15, fontWeight: '600' },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  stepsList: { paddingHorizontal: 16, paddingBottom: 40 },
  stepCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16, marginBottom: 10, borderLeftWidth: 4 },
  stepEmoji: { fontSize: 32, marginRight: 14 },
  stepInfo: { flex: 1 },
  stepNum: { fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, marginBottom: 2 },
  stepTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 2 },
  stepDesc: { color: 'rgba(255,255,255,0.5)', fontSize: 13 },
  stepCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  stepScreenTitle: { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  stepScreenDesc: { color: 'rgba(255,255,255,0.6)', fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 24 },
  sosBtn: { backgroundColor: '#FF2200', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 50, marginBottom: 20 },
  sosBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  lifelineBtn: { backgroundColor: '#1DAA8E', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 50, marginBottom: 20 },
  lifelineBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  stepNav: { flexDirection: 'row', gap: 12, marginTop: 8 },
  navBtn: { flex: 1, paddingVertical: 14, borderRadius: 50, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  navBtnDisabled: { opacity: 0.3 },
  navBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  dots: { flexDirection: 'row', gap: 6, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 20 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.2)' },
});
