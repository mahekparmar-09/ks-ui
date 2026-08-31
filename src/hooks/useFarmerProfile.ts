"use client";

import { useState, useEffect } from "react";
import { type FarmerProfileData, MOCK_PROFILE } from "@/data/mockHistoryData";

const PROFILE_STORAGE_KEY = "kisansetu-profile-data";

/**
 * Returns the logged-in farmer's profile from localStorage.
 * Returns null until the data is loaded (avoids flashing the mock "Ramesh" data).
 */
export function useFarmerProfile(): FarmerProfileData | null {
  const [profile, setProfile] = useState<FarmerProfileData | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (stored) {
        setProfile(JSON.parse(stored) as FarmerProfileData);
      } else {
        setProfile(MOCK_PROFILE);
      }
    } catch {
      setProfile(MOCK_PROFILE);
    }
  }, []);

  return profile;
}
