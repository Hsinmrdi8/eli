import type { Metadata } from "next";
import { TimeCapsuleApp } from "@/components/TimeCapsuleApp";

export const metadata: Metadata = {
  title: "h·e | ۲۲ دسامبر",
  description: "کپسول زمان تولد ۲۴ سالگی",
};

export default function BirthdayCapsulePage() {
  return <TimeCapsuleApp />;
}
