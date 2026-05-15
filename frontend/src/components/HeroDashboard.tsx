import { ThreeDGrowthChart } from "./ThreeDGrowthChart";

export function HeroDashboard() {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
      <div className="w-full h-full max-w-2xl">
        <ThreeDGrowthChart />
      </div>
    </div>
  );
}
