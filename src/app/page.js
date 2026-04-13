import Banner from "@/components/Banner";
import Stats from "@/components/Stats";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-[80vw] mx-auto space-y-10">
      <Banner></Banner>
      <Stats></Stats>
    </div>
  );
}
