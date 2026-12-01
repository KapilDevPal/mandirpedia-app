import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Linking, Platform, ScrollView, TextInput, View, type TextInputProps } from 'react-native';
import { AppText, Button, Chip, Column, Notice, Row } from '@/components/ui';
import { deityLabel } from '@/content';
import { mandirDeities, pickL } from '@/content/mandir';
import { useT, type StringKey } from '@/i18n';
import { fonts, radius, spacing, TOUCH, usePalette } from '@/theme';

/** Puja bookings arrive on this WhatsApp number (international format, no plus sign). */
const WHATSAPP_NUMBER = '919781863239';
const WHATSAPP_DISPLAY = '+91 97818 63239';

const PUJA_TYPES = ['archana', 'abhishek', 'havan', 'path', 'katha', 'shanti'] as const;
const OTHER = 'other';
/** Quick date choices; 'pick' reveals a free-text date field. */
const WHEN = ['asap', 'today', 'tomorrow', 'weekend', 'pick'] as const;
type When = (typeof WHEN)[number];

/**
 * Online puja booking: the person picks a few details and it opens WhatsApp with them
 * as a ready-to-send message. WhatsApp already identifies the sender, so the form never
 * asks for a name or phone number. Nothing is stored or sent by the app itself.
 */
export default function BookPujaScreen() {
  const p = usePalette();
  const { t, lang } = useT();
  const params = useLocalSearchParams<{ deity?: string }>();
  const initialDeity = mandirDeities.some((d) => d.id === params.deity) ? params.deity! : (mandirDeities[0]?.id ?? OTHER);

  const [deity, setDeity] = useState<string>(initialDeity);
  const [type, setType] = useState<string>('archana');
  const [when, setWhen] = useState<When>('asap');
  const [date, setDate] = useState('');
  const [sankalp, setSankalp] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const typeLabel = (k: string) => (k === OTHER ? t('pujaOther') : t(`pujaType_${k}` as StringKey));
  const deityName = (id: string) => (id === OTHER ? t('pujaOther') : deityLabel(id, lang));

  const whenLabel = (w: When) => t(`pujaWhen_${w}` as StringKey);
  const dateText = when === 'pick' ? date.trim() : whenLabel(when);

  const text = (() => {
    const lines = [
      t('pujaMsgHeader'),
      '',
      `${t('pujaDeity')}: ${deityName(deity)}`,
      `${t('pujaType')}: ${typeLabel(type)}`,
      dateText && `${t('pujaDate')}: ${dateText}`,
      sankalp.trim() && `${t('pujaSankalp')}: ${sankalp.trim()}`,
      city.trim() && `${t('pujaCity')}: ${city.trim()}`,
      message.trim() && `\n${message.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  })();

  const send = async () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(t('bookPuja'), t('pujaNoWhatsApp', { phone: WHATSAPP_DISPLAY }));
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: p.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxxl * 2 }} keyboardShouldPersistTaps="handled">
        <Column style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg, gap: spacing.lg }}>
          <Row gap={spacing.md} style={{ alignItems: 'flex-start' }}>
            <View style={{ width: 52, height: 52, borderRadius: radius.pill, backgroundColor: p.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
              <MaterialCommunityIcons name="hands-pray" size={28} color={p.accent} />
            </View>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <AppText variant="title" accessibilityRole="header">
                {t('bookPuja')}
              </AppText>
              <AppText variant="small" tone="muted">
                {t('bookPujaIntro')}
              </AppText>
            </View>
          </Row>

          <View style={{ gap: spacing.sm }}>
            <AppText variant="label">{t('pujaDeity')}</AppText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
              {[...mandirDeities.map((d) => d.id), OTHER].map((id) => (
                <Chip
                  key={id}
                  label={id === OTHER ? t('pujaOther') : pickL(mandirDeities.find((d) => d.id === id)!.short, lang)}
                  selected={deity === id}
                  onPress={() => setDeity(id)}
                />
              ))}
            </ScrollView>
          </View>

          <View style={{ gap: spacing.sm }}>
            <AppText variant="label">{t('pujaType')}</AppText>
            <Row wrap gap={spacing.sm}>
              {[...PUJA_TYPES, OTHER].map((k) => (
                <Chip key={k} label={typeLabel(k)} selected={type === k} onPress={() => setType(k)} />
              ))}
            </Row>
          </View>

          <View style={{ gap: spacing.sm }}>
            <AppText variant="label">{t('pujaDate')}</AppText>
            <Row wrap gap={spacing.sm}>
              {WHEN.map((w) => (
                <Chip key={w} icon={w === 'pick' ? 'calendar-outline' : undefined} label={whenLabel(w)} selected={when === w} onPress={() => setWhen(w)} />
              ))}
            </Row>
            {when === 'pick' && <Field label="" accessibilityLabel={t('pujaDate')} value={date} onChangeText={setDate} placeholder={t('pujaDatePh')} autoFocus />}
          </View>
          <Field label={t('pujaSankalp')} value={sankalp} onChangeText={setSankalp} placeholder={t('pujaSankalpPh')} multiline />
          <Field label={t('pujaCity')} value={city} onChangeText={setCity} autoComplete="postal-address-locality" />
          <Field label={t('pujaMessage')} value={message} onChangeText={setMessage} placeholder={t('pujaMessagePh')} multiline tall />

          {/* exactly what will be sent */}
          <View style={{ gap: spacing.sm }}>
            <AppText variant="label">{t('pujaPreview')}</AppText>
            <View style={{ alignSelf: 'flex-end', maxWidth: '92%', backgroundColor: p.isDark ? '#1F4D2B' : '#DCF8C6', borderRadius: radius.lg, borderTopRightRadius: 4, padding: spacing.md }}>
              <AppText variant="small" style={{ color: p.isDark ? '#F1FFF0' : '#132A13' }}>
                {text}
              </AppText>
            </View>
          </View>

          <Button icon="logo-whatsapp" label={t('pujaSend')} onPress={send} />
          <AppText variant="caption" tone="muted" center>
            {t('pujaSendTo', { phone: WHATSAPP_DISPLAY })}
          </AppText>
          <Notice icon="lock-closed-outline">{t('pujaPrivacy')}</Notice>
        </Column>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, tall, multiline, ...rest }: TextInputProps & { label: string; tall?: boolean }) {
  const p = usePalette();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: spacing.xs }}>
      {!!label && <AppText variant="label">{label}</AppText>}
      <TextInput
        {...rest}
        multiline={multiline}
        accessibilityLabel={rest.accessibilityLabel ?? label}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={p.textMuted}
        style={{
          minHeight: tall ? 110 : TOUCH + 4,
          paddingHorizontal: spacing.md,
          paddingVertical: multiline ? spacing.sm : 0,
          textAlignVertical: multiline ? 'top' : 'center',
          borderRadius: radius.md,
          borderWidth: focused ? 1.5 : 1,
          borderColor: focused ? p.accent : p.border,
          backgroundColor: p.surface,
          color: p.text,
          fontFamily: fonts.ui.regular,
          fontSize: 16,
        }}
      />
    </View>
  );
}
