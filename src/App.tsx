// src/App.tsx
import React, { useState } from "react";
import { Navbar, AppMode } from "./components/Navbar";
import { Sidebar, PrototypeScreenId } from "./components/Sidebar";

// Proto Views
import { LandingView } from "./components/proto/LandingView";
import { OnboardingView } from "./components/proto/OnboardingView";
import { DashboardView } from "./components/proto/DashboardView";
import { SynastryRadarView } from "./components/proto/SynastryRadarView";
import { AiOrbitCompanionView } from "./components/proto/AiOrbitCompanionView";
import { AstrologerMarketplaceView } from "./components/proto/AstrologerMarketplaceView";
import { GuildsCommunityView } from "./components/proto/GuildsCommunityView";
import { TransitStreamView } from "./components/proto/TransitStreamView";
import { VibeCardsView } from "./components/proto/VibeCardsView";
import { GamificationView } from "./components/proto/GamificationView";
import { CreatorStudioView } from "./components/proto/CreatorStudioView";
import { UserProfileView } from "./components/proto/UserProfileView";
import { PremiumUpgradeView } from "./components/proto/PremiumUpgradeView";
import { BusinessAstrologyView } from "./components/proto/BusinessAstrologyView";
import { RelationshipRoomView } from "./components/proto/RelationshipRoomView";
import { ShopView } from "./components/proto/ShopView";
import { LiveCallRoomView } from "./components/proto/LiveCallRoomView";
import { NotificationsView } from "./components/proto/NotificationsView";
import { AnalyticsDashboardView } from "./components/proto/AnalyticsDashboardView";
import { SettingsView } from "./components/proto/SettingsView";

// Materials Views
import { ExecutiveReportView } from "./components/materials/ExecutiveReportView";
import { PitchDeckView } from "./components/materials/PitchDeckView";
import { JudgeArenaView } from "./components/materials/JudgeArenaView";

import { initialCurrentUser, sampleAstrologers } from "./data/astrologyData";
import { UserProfile, Astrologer } from "./types";

export default function App() {
  const [activeMode, setActiveMode] = useState<AppMode>("prototype");
  const [activeScreen, setActiveScreen] = useState<PrototypeScreenId>("landing");
  const [currentUser, setCurrentUser] = useState<UserProfile>(initialCurrentUser);
  const [selectedCallAstro, setSelectedCallAstro] = useState<Astrologer>(sampleAstrologers[0]);

  const handleStartOnboarding = () => {
    setActiveScreen("onboarding");
  };

  const handleCompleteOnboarding = (profileData: Partial<UserProfile>) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...profileData,
    }));
    setActiveScreen("dashboard");
  };

  const handleUpgradeTier = (tierName: string) => {
    setCurrentUser((prev) => ({ ...prev, tier: tierName as any }));
    setActiveScreen("dashboard");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F0] flex flex-col font-sans selection:bg-[#00D1FF] selection:text-black">
      {/* Global Top Navbar */}
      <Navbar activeMode={activeMode} onSelectMode={setActiveMode} />

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Prototype Sidebar (Shown only when in prototype mode) */}
        {activeMode === "prototype" && (
          <Sidebar activeScreen={activeScreen} onSelectScreen={setActiveScreen} />
        )}

        {/* Content View Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Executive Hackathon Materials Modes */}
          {activeMode === "executive_report" && <ExecutiveReportView />}
          {activeMode === "pitch_deck" && <PitchDeckView />}
          {activeMode === "judge_arena" && <JudgeArenaView />}

          {/* Interactive App Prototype Screens */}
          {activeMode === "prototype" && (
            <>
              {activeScreen === "landing" && (
                <LandingView
                  onStartOnboarding={handleStartOnboarding}
                  onExploreDemo={() => setActiveScreen("dashboard")}
                />
              )}

              {activeScreen === "onboarding" && (
                <OnboardingView onComplete={handleCompleteOnboarding} />
              )}

              {activeScreen === "dashboard" && (
                <DashboardView currentUser={currentUser} onNavigate={setActiveScreen} />
              )}

              {activeScreen === "synastry" && (
                <SynastryRadarView currentUser={currentUser} />
              )}

              {activeScreen === "ai_orbit" && (
                <AiOrbitCompanionView currentUser={currentUser} onNavigate={setActiveScreen} />
              )}

              {activeScreen === "astrologers" && (
                <AstrologerMarketplaceView
                  onNavigate={setActiveScreen}
                  onSelectAstrologerForCall={(astro) => setSelectedCallAstro(astro)}
                />
              )}

              {activeScreen === "guilds" && <GuildsCommunityView />}

              {activeScreen === "transit_stream" && <TransitStreamView />}

              {activeScreen === "vibe_cards" && <VibeCardsView currentUser={currentUser} />}

              {activeScreen === "gamification" && <GamificationView currentUser={currentUser} />}

              {activeScreen === "creator_studio" && <CreatorStudioView />}

              {activeScreen === "user_profile" && <UserProfileView currentUser={currentUser} />}

              {activeScreen === "premium_tiers" && (
                <PremiumUpgradeView currentUser={currentUser} onUpgrade={handleUpgradeTier} />
              )}

              {activeScreen === "business_astro" && <BusinessAstrologyView />}

              {activeScreen === "relationship_room" && <RelationshipRoomView />}

              {activeScreen === "shop" && <ShopView />}

              {activeScreen === "live_call" && (
                <LiveCallRoomView
                  astrologer={selectedCallAstro}
                  onEndCall={() => setActiveScreen("astrologers")}
                />
              )}

              {activeScreen === "notifications" && <NotificationsView />}

              {activeScreen === "analytics" && <AnalyticsDashboardView />}

              {activeScreen === "settings" && <SettingsView />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
