import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';
import * as Haptics from 'expo-haptics';

class SimpleSoundService {
  constructor() {
    this.isEnabled = true;
    this.isAudioReady = false;
    this.initialize();
  }

  async initialize() {
    try {
      console.log('🔊 Inicializando serviço de som...');

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
        interruptionModeIOS: InterruptionModeIOS.MixWithOthers,
        playThroughEarpieceAndroid: false,
      });

      console.log('✅ Áudio configurado');
      this.isAudioReady = true;
    } catch (error) {
      console.log('⚠️ Erro ao configurar áudio:', error);
      console.log('🔄 Usando vibração como fallback');
      this.isAudioReady = false;
    }
  }

  async playFromUrl(url, volume = 0.5) {
    if (!this.isEnabled) return;

    try {
      if (this.isAudioReady) {
        const { sound } = await Audio.Sound.createAsync(
          { uri: url },
          { shouldPlay: true, volume }
        );

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            sound.unloadAsync();
          }
        });
      } else {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch (error) {
      console.log('⚠️ Erro ao tocar som:', error);
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {
        console.log('⚠️ Vibração não disponível');
      }
    }
  }

  async playCorrect() {
    console.log('🎵 Tocando som de acerto...');
    const url = 'https://motionape-website.s3.us-east-1.amazonaws.com/Freebies/SoundFX/Sounds/Beep/Beep-05.mp3';
    await this.playFromUrl(url, 0.5);
  }

  async playWrong() {
    console.log('❌ Tocando som de erro...');
    const url = 'https://motionape-website.s3.us-east-1.amazonaws.com/Freebies/SoundFX/Sounds/Beep/Beep-15.mp3';
    await this.playFromUrl(url, 0.4);
  }

  async playVictory() {
    if (!this.isEnabled) return;

    console.log('🏆 Tocando som de vitória...');
    const url = 'https://orangefreesounds.com/wp-content/uploads/2023/06/Victory-fanfare-sound-effect.mp3';

    try {
      if (this.isAudioReady) {
        const { sound } = await Audio.Sound.createAsync(
          { uri: url },
          { shouldPlay: true, volume: 0.6 }
        );

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            sound.unloadAsync();
          }
        });
      }

      // Vibração comemorativa
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 100);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 200);
    } catch (error) {
      console.log('⚠️ Erro ao tocar som de vitória:', error);
    }
  }

  toggle() {
    this.isEnabled = !this.isEnabled;
    console.log(`🔊 Som ${this.isEnabled ? 'ligado' : 'desligado'}`);
    return this.isEnabled;
  }

  setEnabled(enabled) {
    this.isEnabled = enabled;
    console.log(`🔊 Som ${enabled ? 'ligado' : 'desligado'}`);
  }

}

const simpleSoundService = new SimpleSoundService();
export default simpleSoundService;
