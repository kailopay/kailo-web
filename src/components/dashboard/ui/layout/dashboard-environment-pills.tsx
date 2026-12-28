export function DashboardEnvironmentPills() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-800">
        Sandbox
      </span>
      <span className="rounded-md border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[11px] font-medium text-sky-800">
        Stellar Testnet
      </span>
    </div>
  );
}
