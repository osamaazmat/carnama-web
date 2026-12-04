export function HeroCluster() {
  return (
    <div className="hero-cluster" aria-hidden="true">
      <div className="hero-cluster-phone">
        <GarageSketch />
      </div>
      <div className="hero-cluster-cost">
        <CostSketch />
      </div>
      <div className="hero-cluster-record">
        <RecordSketch />
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 3l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function DeviceFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <div className="device-shell rounded-[36px] border border-border bg-surface p-3">
        <div className="mx-auto mb-3 h-1.5 w-20 rounded-full bg-border" />
        <div className="overflow-hidden rounded-[26px] border border-border-subtle bg-background">
          {children}
        </div>
      </div>
    </div>
  );
}

export function GarageSketch() {
  return (
    <DeviceFrame>
      <div className="px-4 py-3" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold">Vehicles</span>
          <span className="text-[13px] text-text-muted">All</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="rounded-card border border-border-subtle bg-surface px-3 py-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[15px] font-semibold leading-tight">
                  2021 Honda Civic
                </p>
                <p className="mt-1 text-[13px] text-text-muted">LEA-2148</p>
              </div>
              <span className="pill pill-muted">Car</span>
            </div>
          </div>
          <div className="rounded-card border border-border-subtle bg-surface px-3 py-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[15px] font-semibold leading-tight">
                  2022 Yamaha YBR
                </p>
                <p className="mt-1 text-[13px] text-text-muted">ICT-1902</p>
              </div>
              <span className="pill pill-muted">Bike</span>
            </div>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

export function RecordSketch() {
  return (
    <div className="card px-4 py-4" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold">Oil change</p>
          <p className="mt-1 text-[13px] text-text-muted">
            42,100 km · Rs 4,500
          </p>
        </div>
        <span className="pill pill-verified">
          <ShieldIcon />
          Verified
        </span>
      </div>
    </div>
  );
}

export function CostSketch() {
  return (
    <div className="card px-4 py-4" aria-hidden="true">
      <p className="text-[13px] text-text-muted">This month</p>
      <p className="mt-1 text-[22px] font-semibold tracking-tight">Rs 18,400</p>
      <div className="mt-3 flex gap-4 text-[13px] text-text-secondary">
        <span>Service 12,200</span>
        <span>Fuel 6,200</span>
      </div>
    </div>
  );
}

export function MapSketch() {
  return (
    <DeviceFrame>
      <div aria-hidden="true">
        <div className="border-b border-border-subtle px-4 py-3">
          <p className="text-[13px] text-text-muted">Nearby</p>
          <p className="mt-1 text-[16px] font-semibold">Workshops</p>
        </div>
        <div className="space-y-3 px-4 py-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <p className="text-[15px] font-semibold">Al-Noor Autos</p>
              <span className="text-[13px] text-text-muted">2.4 km</span>
            </div>
            <p className="mt-1 text-[13px] text-success">Open · closes 6:00 PM</p>
          </div>
          <div className="border-t border-border-subtle pt-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[15px] font-semibold">City Bike Works</p>
              <span className="text-[13px] text-text-muted">5.1 km</span>
            </div>
            <p className="mt-1 text-[13px] text-text-muted">Book a visit</p>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}
