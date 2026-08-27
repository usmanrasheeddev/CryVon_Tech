"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";

export default function CrispChat() {
  useEffect(() => {
    Crisp.configure("eb35434d-0c6f-4fd8-ab06-721919df17ad");
  }, []);

  return null;
}
