import { useState } from "react";
import { Alert, Image, Linking, Pressable, ScrollView, View, type ImageSourcePropType } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

import solarRooftopIndustrial from "../assets/solar-rooftop-industrial.png";
import residentialRooftops from "../assets/residential-rooftops.png";
import solarPanelsResidential from "../assets/solar-panels-residential.png";
import solarPanelStructure from "../assets/solar-panel-structure.png";
import commercialRooftopSolar from "../assets/commercial-rooftop-solar.png";
import solanHillsideSolar from "../assets/solan-hillside-solar.png";
import solarArrayStructure from "../assets/solar-array-structure.png";
import hillsidePanelInstallation from "../assets/hillside-panel-installation.png";
import solarHomeCollage from "../assets/solar-home-collage.png";
import solarFieldPanels from "../assets/solar-field-panels.png";

type PhotoSource = ImageSourcePropType;

const PHONE = "+918894903174";
const WHATSAPP = "918894903174";
const ADDRESS = "Sahni Complex, Near Zudio and G Square Mall, Kotlanala, Ward Number 7, Solan, Himachal Pradesh 173212, India.";
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const GOOGLE_PROFILE = "https://www.google.com/search?kgmid=%2Fg%2F11zz4r832d";

async function openLink(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Could not open that link", "Please call SBC Solar at +91 88949 03174.");
  }
}

function whatsapp(message: string) {
  return openLink(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`);
}

function SectionTitle({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-[10px] font-bold tracking-[2px] text-primary">{kicker}</Text>
      <Text className="text-[25px] font-semibold leading-[31px] tracking-[-0.7px] text-foreground">{title}</Text>
      {copy ? <Text className="mt-2 text-[14px] leading-[21px] text-muted-foreground">{copy}</Text> : null}
    </View>
  );
}

function SolarPhoto({
  source,
  accessibilityLabel,
  className,
  transition = 180,
}: {
  source: PhotoSource;
  accessibilityLabel?: string;
  className: string;
  transition?: number;
}) {
  return (
    <View className={className}>
      <Image
        source={source}
        resizeMode="cover"
        accessibilityLabel={accessibilityLabel}
        accessible={Boolean(accessibilityLabel)}
        className="h-full w-full"
      />
    </View>
  );
}

function QuickButton({
  title,
  subtitle,
  icon,
  primary,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: "phone.fill" | "message.fill";
  primary?: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      className={`min-h-[64px] flex-1 flex-row items-center gap-3 rounded-control px-4 active:opacity-80 ${primary ? "bg-primary" : "bg-secondary"}`}
      onPress={onPress}
    >
      <SymbolView {...symbolProps(icon, icon === "message.fill" ? { android: "chat" } : {})} size={19} tintColor={primary ? colors.primaryForeground : colors.primary} />
      <View className="flex-1">
        <Text className={`text-[14px] font-semibold ${primary ? "text-primary-foreground" : "text-secondary-foreground"}`}>{title}</Text>
        <Text className={`mt-0.5 text-[10px] ${primary ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

function ServiceRow({
  number,
  title,
  detail,
  image,
  message,
}: {
  number: string;
  title: string;
  detail: string;
  image: PhotoSource;
  message: string;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Enquire about ${title}`}
      className="min-h-[86px] flex-row items-center gap-3 border-b border-border py-3 active:bg-secondary/60"
      onPress={() => void whatsapp(message)}
    >
      <SolarPhoto source={image} className="relative h-[62px] w-[66px] shrink-0 rounded-control" transition={160} />
      <View className="min-w-0 flex-1">
        <Text className="text-[9px] font-bold tracking-[1.4px] text-primary">{number}</Text>
        <Text className="mt-1 text-[15px] font-semibold text-foreground">{title}</Text>
        <Text className="mt-1 text-[11px] leading-[16px] text-muted-foreground">{detail}</Text>
      </View>
      <SymbolView {...symbolProps("arrow.right")} size={17} tintColor={colors.primary} />
    </Pressable>
  );
}

function PackageBlock({
  capacity,
  nonSubsidy,
  eligible,
  image,
}: {
  capacity: string;
  nonSubsidy: string;
  eligible: string;
  image: PhotoSource;
}) {
  const colors = useThemeColors();
  return (
    <View className="overflow-hidden rounded-card bg-card">
      <SolarPhoto source={image} className="relative h-[142px] w-full" transition={200} />
      <View className="px-4 pb-4 pt-3">
        <Text className="text-[23px] font-bold tracking-[-0.7px] text-foreground">{capacity}</Text>
        <View className="mt-3 flex-row gap-3">
          <View className="flex-1">
            <Text className="text-[10px] leading-[14px] text-muted-foreground">Non-subsidy promotional price</Text>
            <Text className="mt-1 text-[16px] font-semibold text-foreground">{nonSubsidy}</Text>
          </View>
          <View className="w-px bg-border" />
          <View className="flex-1">
            <Text className="text-[10px] leading-[14px] text-muted-foreground">Subsidy-eligible model</Text>
            <Text className="mt-1 text-[16px] font-semibold text-foreground">{eligible}</Text>
            <Text className="mt-1 text-[9px] text-muted-foreground">Before any applicable subsidy</Text>
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          className="mt-4 min-h-[48px] flex-row items-center justify-center gap-2 rounded-control bg-primary px-3 active:opacity-80"
          onPress={() => void whatsapp(`Hello SBC Solar, I am interested in the ${capacity} solar system package. Please share current availability, a site-specific quotation and details of any applicable subsidy.`)}
        >
          <Text className="text-[12px] font-semibold text-primary-foreground">Enquire for {capacity}</Text>
          <SymbolView {...symbolProps("arrow.right")} size={15} tintColor={colors.primaryForeground} />
        </Pressable>
      </View>
    </View>
  );
}

function FaqRow({
  id,
  question,
  answer,
  open,
  onPress,
}: {
  id: string;
  question: string;
  answer: string;
  open: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  return (
    <View className="border-b border-border">
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} className="min-h-[54px] flex-row items-center gap-3 py-3 active:opacity-70" onPress={onPress}>
        <Text className="w-[24px] text-[10px] font-bold text-primary">{id}</Text>
        <Text className="min-w-0 flex-1 text-[13px] font-semibold leading-[19px] text-foreground">{question}</Text>
        <SymbolView {...symbolProps(open ? "chevron.up" : "chevron.down")} size={17} tintColor={colors.primary} />
      </Pressable>
      {open ? <Text className="pb-4 pl-[36px] pr-5 text-[12px] leading-[19px] text-muted-foreground">{answer}</Text> : null}
    </View>
  );
}

export default function SolarSolutionsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [openFaq, setOpenFaq] = useState("01");

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="dark" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingTop: insets.top + 13, paddingBottom: Math.max(insets.bottom, 20) + 35 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-margin">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="h-[37px] w-[37px] items-center justify-center rounded-control bg-forest">
                <SymbolView {...symbolProps("sun.max.fill")} size={19} tintColor={colors.solar} />
              </View>
              <View>
                <Text className="text-[15px] font-bold tracking-[1.2px] text-foreground">SBC SOLAR</Text>
                <Text className="mt-0.5 text-[8px] font-semibold tracking-[1.25px] text-muted-foreground">POWERING A BRIGHTER TOMORROW</Text>
              </View>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Call SBC Solar" className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-secondary active:opacity-70" onPress={() => void openLink(`tel:${PHONE}`)}>
              <SymbolView {...symbolProps("phone.fill")} size={19} tintColor={colors.primary} />
            </Pressable>
          </View>

          <View className="mt-7">
            <Text className="text-[10px] font-bold tracking-[2px] text-primary">SOLAR SOLUTIONS · SOLAN</Text>
            <Text accessibilityRole="header" className="mt-3 max-w-[360px] text-[32px] font-semibold leading-[37px] tracking-[-1px] text-foreground">Where would you like to start?</Text>
            <Text className="mt-2 max-w-[350px] text-[14px] leading-[21px] text-muted-foreground">Find solar options for your home or business, then talk directly with SBC Solar.</Text>
          </View>

          <View className="mt-5 flex-row gap-3">
            <QuickButton title="Call the team" subtitle="+91 88949 03174" icon="phone.fill" primary onPress={() => void openLink(`tel:${PHONE}`)} />
            <QuickButton title="WhatsApp" subtitle="Ask about solar" icon="message.fill" onPress={() => void whatsapp("Hello SBC Solar, I am interested in solar solutions for my property in Solan. Please share the available options.")} />
          </View>

          <View className="relative mt-5 h-[178px] overflow-hidden rounded-card bg-forest">
            <SolarPhoto source={solanHillsideSolar} accessibilityLabel="Solar panels on a rooftop with the Himachal hills beyond" className="absolute inset-0" transition={220} />
            <View className="absolute inset-0 bg-forest/70" />
            <View className="absolute bottom-0 left-0 right-0 p-4">
              <Text className="text-[9px] font-bold tracking-[1.8px] text-primary-foreground/80">SBC SOLAR · KOTLANALA</Text>
              <Text className="mt-2 max-w-[275px] text-[21px] font-semibold leading-[26px] text-primary-foreground">A local conversation about cleaner energy.</Text>
            </View>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="01 / CHOOSE A DIRECTION" title="Solar solutions" copy="Tap an option to start a focused WhatsApp enquiry." />
            <ServiceRow number="01" title="Residential solar" detail="Homes, independent houses, and rooftops" image={solarPanelsResidential} message="Hello SBC Solar, I am interested in residential solar for my home in Solan. Please help me explore suitable options." />
            <ServiceRow number="02" title="Commercial solar" detail="Shops, offices, and business premises" image={commercialRooftopSolar} message="Hello SBC Solar, I am interested in commercial solar for my business. Please share the options and next steps." />
            <ServiceRow number="03" title="On-grid systems" detail="Solar configurations for grid-connected properties" image={solarRooftopIndustrial} message="Hello SBC Solar, I would like to enquire about an on-grid solar system. Please help me understand suitable options." />
            <ServiceRow number="04" title="Off-grid systems" detail="Explore solar with battery-based storage" image={hillsidePanelInstallation} message="Hello SBC Solar, I would like to enquire about an off-grid solar system with battery storage. Please share suitable options." />
            <ServiceRow number="05" title="Hybrid systems" detail="Grid connection and storage, by configuration" image={solanHillsideSolar} message="Hello SBC Solar, I am interested in a hybrid solar system. Please help me explore a suitable configuration." />
            <ServiceRow number="06" title="Complete installations" detail="Panels, components, planning, and installation" image={solarFieldPanels} message="Hello SBC Solar, I am interested in a complete solar system and installation. Please share the information and enquiry process." />
          </View>

          <View className="mt-9">
            <SectionTitle kicker="02 / PACKAGE INFORMATION" title="Supplied package prices" copy="A starting point for the conversation—not a final quotation." />
            <View className="gap-4">
              <PackageBlock capacity="3 KW" nonSubsidy="₹1,40,000" eligible="₹1,70,000" image={residentialRooftops} />
              <PackageBlock capacity="5 KW" nonSubsidy="₹2,00,000" eligible="₹2,40,000" image={commercialRooftopSolar} />
            </View>
            <Text className="mt-3 text-[10px] leading-[16px] text-muted-foreground">Promotional prices from supplied business information, not guaranteed current quotes. Final cost depends on site inspection, system configuration, equipment selection, and installation requirements. Subsidy is subject to current government rules and approval.</Text>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="03 / PRODUCTS" title="Components for your system" />
            <View className="overflow-hidden rounded-card bg-card">
              <ProductLine icon="sun.max.fill" title="Solar panels" detail="Residential and commercial modules" image={solarPanelStructure} />
              <ProductLine icon="bolt.fill" title="Solar inverters" detail="Options for different system configurations" />
              <ProductLine icon="battery.100" title="Solar batteries" detail="Energy storage for suitable installations" />
              <ProductLine icon="square.grid.2x2" title="Mounting structures" detail="Rooftop panel support and mounting" image={solarArrayStructure} />
              <ProductLine icon="square.grid.2x2" title="Complete kits & accessories" detail="Explore packages and system components" />
            </View>
            <Pressable accessibilityRole="button" className="mt-3 min-h-[48px] flex-row items-center justify-between rounded-control bg-secondary px-4 active:opacity-75" onPress={() => void whatsapp("Hello SBC Solar, I would like to enquire about solar products and components. Please share current availability and options.")}>
              <Text className="text-[12px] font-semibold text-secondary-foreground">Ask about solar products</Text>
              <SymbolView {...symbolProps("arrow.right")} size={16} tintColor={colors.primary} />
            </Pressable>
          </View>

          <View className="mt-9 rounded-card bg-forest px-5 py-5">
            <Text className="text-[10px] font-bold tracking-[1.7px] text-primary-foreground/75">04 / SUBSIDY GUIDANCE</Text>
            <Text className="mt-3 text-[23px] font-semibold leading-[28px] text-primary-foreground">Understand the process before you apply.</Text>
            <Text className="mt-2 text-[12px] leading-[19px] text-primary-foreground/80">Explore applicable rooftop solar schemes, potential eligibility, system options, and application guidance.</Text>
            <Pressable accessibilityRole="button" className="mt-4 min-h-[48px] flex-row items-center justify-center gap-2 rounded-control bg-solar px-4 active:opacity-80" onPress={() => void whatsapp("Hello SBC Solar, I would like to enquire about residential rooftop solar subsidy guidance. Please share the applicable process and current information.")}>
              <Text className="text-[12px] font-semibold text-forest">Enquire about subsidy</Text>
              <SymbolView {...symbolProps("arrow.right")} size={15} tintColor={colors.forest} />
            </Pressable>
            <Text className="mt-3 text-[10px] leading-[16px] text-primary-foreground/75">Availability and amounts depend on the latest government guidelines and applicable eligibility. Approval is not guaranteed.</Text>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="05 / BRANDS MENTIONED" title="Brands in the supplied product information" copy="Confirm current availability directly with the store. No dealership or exclusive partnership is implied." />
            <View className="flex-row flex-wrap gap-2">
              <BrandPill>Luminous</BrandPill><BrandPill>Servotech</BrandPill><BrandPill>Livguard</BrandPill><BrandPill>Vikram Solar</BrandPill><BrandPill>Eastman</BrandPill><BrandPill>UTL</BrandPill><BrandPill>Usha Shriram</BrandPill>
            </View>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="06 / PHOTO NOTES" title="Solar around the rooftop" copy="Images supplied for this SBC Solar demo; no project locations or customer identities are implied." />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingRight: 20 }}>
              <GalleryPhoto source={solarRooftopIndustrial} label="Rooftop panels" />
              <GalleryPhoto source={residentialRooftops} label="Residential rooftops" />
              <GalleryPhoto source={solarPanelsResidential} label="Solar at home" />
              <GalleryPhoto source={solarPanelStructure} label="Panel structure" />
              <GalleryPhoto source={commercialRooftopSolar} label="Commercial solar" />
              <GalleryPhoto source={solanHillsideSolar} label="Solar in the hills" />
              <GalleryPhoto source={solarArrayStructure} label="Panel array" />
              <GalleryPhoto source={hillsidePanelInstallation} label="Hillside installation" />
              <GalleryPhoto source={solarHomeCollage} label="Home solar options" />
              <GalleryPhoto source={solarFieldPanels} label="Solar field" />
            </ScrollView>
          </View>

          <View className="mt-9 flex-row items-center justify-between gap-3 rounded-card bg-secondary px-4 py-4">
            <View className="flex-1">
              <Text className="text-[10px] font-bold tracking-[1.4px] text-primary">GOOGLE BUSINESS LISTING</Text>
              <View className="mt-2 flex-row items-baseline gap-2">
                <Text className="text-[28px] font-bold tracking-[-1px] text-foreground">5.0</Text>
                <Text className="text-[12px] text-muted-foreground">/ 5 · 3 reviews</Text>
              </View>
              <Text className="mt-1 text-[9px] text-muted-foreground">Rating shown from supplied listing information.</Text>
            </View>
            <Pressable accessibilityRole="link" className="min-h-[44px] min-w-[44px] flex-row items-center gap-2 rounded-control bg-card px-3 active:opacity-75" onPress={() => void openLink(GOOGLE_PROFILE)}>
              <Text className="text-[11px] font-semibold text-primary">View reviews</Text>
              <SymbolView {...symbolProps("arrow.up.right")} size={14} tintColor={colors.primary} />
            </Pressable>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="07 / QUESTIONS & ANSWERS" title="Good to know" />
            <FaqRow id="01" question="What solar capacity suits my home?" answer="The suitable capacity depends on electricity use, rooftop space, budget, and system requirements. Contact SBC Solar to discuss your property." open={openFaq === "01"} onPress={() => setOpenFaq((current) => current === "01" ? "" : "01")} />
            <FaqRow id="02" question="Does SBC Solar offer commercial solutions?" answer="SBC Solar provides solar solutions for residential and commercial requirements. Contact the business to discuss your project." open={openFaq === "02"} onPress={() => setOpenFaq((current) => current === "02" ? "" : "02")} />
            <FaqRow id="03" question="How do on-grid and off-grid systems differ?" answer="On-grid systems connect to the electricity grid. Off-grid systems use storage and operate independently of the grid. Hybrid systems combine features depending on their configuration." open={openFaq === "03"} onPress={() => setOpenFaq((current) => current === "03" ? "" : "03")} />
            <FaqRow id="04" question="Are rooftop solar subsidies available?" answer="Eligible residential consumers may be able to access applicable government schemes. Availability and benefits depend on current guidelines." open={openFaq === "04"} onPress={() => setOpenFaq((current) => current === "04" ? "" : "04")} />
            <FaqRow id="05" question="Can I request a solar quotation?" answer="Yes. Contact SBC Solar with your property and electricity requirements to discuss suitable system options and a site-specific quotation." open={openFaq === "05"} onPress={() => setOpenFaq((current) => current === "05" ? "" : "05")} />
            <FaqRow id="06" question="Which brands are currently available?" answer="The supplied information mentions Luminous, Servotech, Livguard, Vikram Solar, Eastman, UTL, and Usha Shriram. Confirm current stock directly with the store." open={openFaq === "06"} onPress={() => setOpenFaq((current) => current === "06" ? "" : "06")} />
          </View>

          <View className="mt-9">
            <SectionTitle kicker="08 / CONTACT SBC SOLAR" title="A local team, one message away." copy="Sahni Complex, near Zudio and G Square Mall, Kotlanala, Ward Number 7, Solan, Himachal Pradesh 173212." />
            <Pressable accessibilityRole="button" className="min-h-[52px] flex-row items-center justify-between border-b border-border active:bg-secondary/60" onPress={() => void openLink("tel:+918894903174")}><Text className="text-[14px] font-semibold text-foreground">+91 88949 03174</Text><Text className="text-[10px] font-bold text-primary">CALL</Text></Pressable>
            <Pressable accessibilityRole="button" className="min-h-[52px] flex-row items-center justify-between border-b border-border active:bg-secondary/60" onPress={() => void openLink("tel:+919816100234")}><Text className="text-[14px] text-foreground">+91 98161 00234</Text><Text className="text-[10px] font-bold text-primary">CALL</Text></Pressable>
            <Pressable accessibilityRole="button" className="min-h-[52px] flex-row items-center justify-between border-b border-border active:bg-secondary/60" onPress={() => void openLink("tel:+918219182071")}><Text className="text-[14px] text-foreground">+91 82191 82071</Text><Text className="text-[10px] font-bold text-primary">CALL</Text></Pressable>
            <Pressable accessibilityRole="button" className="min-h-[52px] flex-row items-center justify-between border-b border-border active:bg-secondary/60" onPress={() => void openLink("tel:+919816080323")}><Text className="text-[14px] text-foreground">+91 98160 80323</Text><Text className="text-[10px] font-bold text-primary">CALL</Text></Pressable>
            <Pressable accessibilityRole="link" className="mt-3 min-h-[48px] flex-row items-center justify-center gap-2 rounded-control bg-secondary px-4 active:opacity-75" onPress={() => void openLink(DIRECTIONS)}>
              <SymbolView {...symbolProps("mappin.and.ellipse")} size={17} tintColor={colors.primary} />
              <Text className="text-[12px] font-semibold text-secondary-foreground">Open directions to SBC Solar</Text>
              <SymbolView {...symbolProps("arrow.up.right")} size={14} tintColor={colors.primary} />
            </Pressable>
          </View>

          <View className="mt-9">
            <SectionTitle kicker="09 / SOCIAL" title="Stay connected" />
            <SocialLink title="Instagram · @sbc_solar" url="https://www.instagram.com/sbc_solar/" />
            <SocialLink title="Instagram · @sbc_solar_" url="https://www.instagram.com/sbc_solar_/" />
            <SocialLink title="Facebook · SBC Solar HP" url="https://www.facebook.com/p/SBC-solar-HP-61593679768040/" />
          </View>

          <View className="mt-9 items-start rounded-card bg-secondary px-5 py-5">
            <Text className="text-[10px] font-bold tracking-[1.6px] text-primary">THE NEXT STEP</Text>
            <Text className="mt-3 max-w-[290px] text-[25px] font-semibold leading-[31px] text-foreground">Ready to explore solar?</Text>
            <Text className="mt-2 text-[12px] leading-[19px] text-muted-foreground">Share a little about your property and the team can guide the conversation.</Text>
            <Pressable accessibilityRole="button" className="mt-4 min-h-[50px] flex-row items-center justify-center gap-2 rounded-control bg-primary px-4 active:opacity-80" onPress={() => void whatsapp("Hello SBC Solar, I am ready to explore solar for my home or business in Solan. Please share the next steps.")}>
              <Text className="text-[12px] font-semibold text-primary-foreground">Start a WhatsApp enquiry</Text>
              <SymbolView {...symbolProps("arrow.up.right")} size={15} tintColor={colors.primaryForeground} />
            </Pressable>
          </View>

          <View className="mt-8 border-t border-border pt-5">
            <Text className="text-[13px] font-bold tracking-[1.3px] text-foreground">SBC SOLAR</Text>
            <Text className="mt-2 text-[10px] leading-[16px] text-muted-foreground">Powering a brighter tomorrow. Solar energy solutions in Solan, Himachal Pradesh.</Text>
            <Text className="mt-3 text-[9px] text-muted-foreground">© 2026 SBC Solar · Website demo design</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function ProductLine({ icon, title, detail, image }: { icon: Parameters<typeof symbolProps>[0]; title: string; detail: string; image?: PhotoSource }) {
  const colors = useThemeColors();
  return (
    <View className="min-h-[76px] flex-row items-center gap-3 border-b border-border px-3 py-3">
      {image ? <SolarPhoto source={image} className="relative h-[49px] w-[53px] shrink-0 rounded-control" transition={150} /> : <View className="h-[49px] w-[53px] items-center justify-center rounded-control bg-secondary"><SymbolView {...symbolProps(icon)} size={19} tintColor={colors.primary} /></View>}
      <View className="min-w-0 flex-1"><Text className="text-[13px] font-semibold text-foreground">{title}</Text><Text className="mt-1 text-[10px] leading-[15px] text-muted-foreground">{detail}</Text></View>
    </View>
  );
}

function BrandPill({ children }: { children: string }) {
  return <View className="min-h-[38px] justify-center rounded-control bg-secondary px-3"><Text className="text-[11px] font-semibold text-secondary-foreground">{children}</Text></View>;
}

function GalleryPhoto({ source, label }: { source: PhotoSource; label: string }) {
  return <View className="w-[172px] overflow-hidden rounded-card bg-card"><SolarPhoto source={source} className="relative h-[132px] w-full" transition={180} /><Text className="px-3 py-3 text-[11px] font-semibold text-foreground">{label}</Text></View>;
}

function SocialLink({ title, url }: { title: string; url: string }) {
  const colors = useThemeColors();
  return <Pressable accessibilityRole="link" className="min-h-[48px] flex-row items-center justify-between border-b border-border active:bg-secondary/60" onPress={() => void openLink(url)}><Text className="text-[12px] font-medium text-foreground">{title}</Text><SymbolView {...symbolProps("arrow.up.right")} size={15} tintColor={colors.primary} /></Pressable>;
}
