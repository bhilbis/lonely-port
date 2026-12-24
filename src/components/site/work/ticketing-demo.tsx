"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  Plane,
  Train,
  TrendingUp,
  Users,
} from "lucide-react";
import { BrowserFrame, Stage, StageControls, StageTab } from "./frames";

/**
 * A small, clickable recreation of TravelLink (the UKK ticketing app):
 * search a route, pick a seat, get the e-ticket, then the admin view.
 * Layout follows the real repo; the labels come in both languages and the
 * data is sample data.
 */

type View = "search" | "seat" | "ticket" | "admin";

const views: { id: View; url: string }[] = [
  { id: "search", url: "demo.travellink.example/kereta-api" },
  { id: "seat", url: "demo.travellink.example/kereta-api/12/schedule/4" },
  { id: "ticket", url: "demo.travellink.example/myaccount/bookings" },
  { id: "admin", url: "demo.travellink.example/admin/dashboard" },
];

const copy = {
  en: {
    note: "Live demo · sample data · click around",
    views: { search: "Search", seat: "Seat map", ticket: "E-ticket", admin: "Admin" },
    signIn: "Sign in",
    signUp: "Sign up",
    train: "Train",
    plane: "Flight",
    from: "From",
    to: "To",
    date: "Date",
    day: "Sat, 10 Jan",
    passengers: "Passengers",
    onePassenger: "1 adult",
    trainsFound: "3 trains available",
    flightsFound: "3 flights available",
    economy: "Economy",
    executive: "Executive",
    pickSeat: "Pick a seat",
    chooseSeat: "Choose a seat",
    seatLabel: (code: string, taken: boolean) => `Seat ${code}${taken ? " (taken)" : ""}`,
    free: "Available",
    chosen: "Selected",
    taken: "Taken",
    summary: "Summary",
    seat: "Seat",
    pay: "Continue to payment",
    myBookings: "My bookings",
    trainTicket: "Train e-ticket",
    confirmed: "Confirmed",
    seatNumber: "Seat number",
    departure: "Departure",
    destination: "Destination",
    checkIn: "Check in 30 minutes before departure",
    menu: ["Dashboard", "Order list", "Order history", "Routes", "Schedules", "Airlines", "Staff"],
    totalSold: "Total tickets sold",
    revenue: "Revenue",
    revenueValue: "Rp 48.6M",
    totalBooked: "Total booked",
    sales: "Ticket sales",
    sold: "Sold",
    booked: "Booked",
    sample: "Sample data",
    number: (n: number) => n.toLocaleString("en-US"),
  },
  id: {
    note: "Demo langsung · data contoh · silakan klik",
    views: { search: "Cari", seat: "Kursi", ticket: "E-tiket", admin: "Admin" },
    signIn: "Masuk",
    signUp: "Daftar",
    train: "Kereta Api",
    plane: "Pesawat",
    from: "Dari",
    to: "Ke",
    date: "Tanggal",
    day: "Sab, 10 Jan",
    passengers: "Penumpang",
    onePassenger: "1 Dewasa",
    trainsFound: "3 jadwal kereta tersedia",
    flightsFound: "3 penerbangan tersedia",
    economy: "Ekonomi",
    executive: "Eksekutif",
    pickSeat: "Pilih kursi",
    chooseSeat: "Pilih Kursi",
    seatLabel: (code: string, taken: boolean) => `Kursi ${code}${taken ? " (terisi)" : ""}`,
    free: "Tersedia",
    chosen: "Dipilih",
    taken: "Terisi",
    summary: "Ringkasan",
    seat: "Kursi",
    pay: "Lanjut bayar",
    myBookings: "Pesanan saya",
    trainTicket: "E-Tiket Kereta",
    confirmed: "Terkonfirmasi",
    seatNumber: "Nomor Kursi",
    departure: "Keberangkatan",
    destination: "Tujuan",
    checkIn: "Check-in 30 menit sebelum keberangkatan",
    menu: ["Dashboard", "Daftar pesanan", "Riwayat pesanan", "Rute", "Jadwal", "Maskapai", "Petugas"],
    totalSold: "Tiket terjual",
    revenue: "Pendapatan",
    revenueValue: "Rp 48,6 jt",
    totalBooked: "Tiket dipesan",
    sales: "Penjualan tiket",
    sold: "Terjual",
    booked: "Dipesan",
    sample: "Data contoh",
    number: (n: number) => n.toLocaleString("id-ID"),
  },
};

type DemoCopy = (typeof copy)[keyof typeof copy];

const schedules = [
  { id: 1, name: "Penataran", cls: "economy", dep: "06:15", arr: "08:20", price: 12000 },
  { id: 2, name: "Jayakarta", cls: "executive", dep: "09:40", arr: "11:35", price: 85000 },
  { id: 3, name: "Tumapel", cls: "economy", dep: "13:05", arr: "15:12", price: 15000 },
] as const;

const occupied = new Set(["EKS-1B", "EKS-1F", "EKS-2A", "EKS-2D", "EKS-3C", "EKS-3E", "EKS-4B"]);
const seatLetters = ["A", "B", "C", "D", "E", "F"];

const AUTO_MS = 5200;

export function TicketingDemo({
  lang = "en",
  note,
}: {
  lang?: keyof typeof copy;
  /** Shown before the standard note, for pages that need more context. */
  note?: string;
}) {
  const t = copy[lang];
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState<View>("search");
  const [mode, setMode] = useState<"train" | "plane">("train");
  const [picked, setPicked] = useState(1);
  const [seat, setSeat] = useState("EKS-2C");
  const [auto, setAuto] = useState(true);

  // Walk through the flow by itself until the visitor clicks something.
  useEffect(() => {
    if (!auto || !inView || reduceMotion) return;
    const timer = setTimeout(() => {
      const idx = views.findIndex((v) => v.id === view);
      setView(views[(idx + 1) % views.length].id);
    }, AUTO_MS);
    return () => clearTimeout(timer);
  }, [auto, inView, reduceMotion, view]);

  const go = (next: View) => {
    setAuto(false);
    setView(next);
  };

  const current = views.find((v) => v.id === view)!;
  const train = schedules.find((s) => s.id === picked) ?? schedules[1];

  const running = auto && inView && !reduceMotion;

  return (
    <div ref={rootRef} className="w-full">
      <Stage>
        <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 lg:p-10">
          <BrowserFrame url={current.url} className="h-full w-full max-w-[980px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 overflow-hidden"
              >
                {view === "search" && (
                  <SearchView
                    t={t}
                    mode={mode}
                    setMode={(m) => {
                      setAuto(false);
                      setMode(m);
                    }}
                    picked={picked}
                    onPick={(id) => {
                      setPicked(id);
                      go("seat");
                    }}
                  />
                )}
                {view === "seat" && (
                  <SeatView
                    t={t}
                    train={train}
                    seat={seat}
                    onSeat={(s) => {
                      setAuto(false);
                      setSeat(s);
                    }}
                    onNext={() => go("ticket")}
                  />
                )}
                {view === "ticket" && <TicketView t={t} train={train} seat={seat} />}
                {view === "admin" && <AdminView t={t} />}
              </motion.div>
            </AnimatePresence>
          </BrowserFrame>
        </div>
        {running && (
          <motion.span
            key={view}
            aria-hidden
            className="absolute bottom-0 left-0 h-[2px] bg-brand"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
          />
        )}
      </Stage>

      <StageControls note={note ? `${note} · ${t.note}` : t.note}>
        {views.map((v, i) => (
          <StageTab key={v.id} active={v.id === view} onClick={() => go(v.id)}>
            0{i + 1} {t.views[v.id]}
          </StageTab>
        ))}
      </StageControls>
    </div>
  );
}

/* ---------- App chrome ---------- */

function AppBar({ right }: { right?: React.ReactNode }) {
  return (
    <div className="flex h-11 items-center justify-between border-b border-zinc-100 px-4">
      <span className="text-[13px] font-semibold tracking-tight">TravelLink</span>
      <div className="flex items-center gap-3 text-[11px] text-zinc-500">{right}</div>
    </div>
  );
}

/* ---------- 01 Search ---------- */

function SearchView({
  t,
  mode,
  setMode,
  picked,
  onPick,
}: {
  t: DemoCopy;
  mode: "train" | "plane";
  setMode: (m: "train" | "plane") => void;
  picked: number;
  onPick: (id: number) => void;
}) {
  const isTrain = mode === "train";
  return (
    <div className="flex h-full flex-col">
      <AppBar
        right={
          <>
            <span>{t.signIn}</span>
            <span className="rounded-md bg-zinc-900 px-2.5 py-1 text-white">{t.signUp}</span>
          </>
        }
      />
      <div className="flex-1 overflow-hidden px-4 pt-4 sm:px-5">
        <div className="inline-flex rounded-lg bg-zinc-100 p-1 text-[11px] font-medium">
          {(
            [
              ["train", t.train, Train],
              ["plane", t.plane, Plane],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                mode === id ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            [t.from, isTrain ? "Surabaya Gubeng" : "Surabaya (SUB)"],
            [t.to, isTrain ? "Malang" : "Jakarta (CGK)"],
            [t.date, t.day],
            [t.passengers, t.onePassenger],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-zinc-200 px-2.5 py-1.5">
              <p className="text-[9.5px] uppercase tracking-wide text-zinc-400">{k}</p>
              <p className="truncate text-[11.5px] font-medium">{v}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 mb-2 flex items-center gap-1.5 text-[11px] text-zinc-500">
          <CalendarDays className="h-3.5 w-3.5" /> {isTrain ? t.trainsFound : t.flightsFound}
        </p>
        <div className="space-y-2">
          {schedules.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onPick(s.id)}
              className={`w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all hover:border-zinc-400 ${
                s.id === 3 ? "hidden sm:flex" : "flex"
              } ${picked === s.id ? "border-zinc-900 bg-zinc-50" : "border-zinc-200"}`}
            >
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold">
                  {isTrain ? s.name : ["Garuda GA-311", "Citilink QG-711", "Lion JT-693"][s.id - 1]}
                  <span className="ml-1.5 font-normal text-zinc-500">· {isTrain ? t[s.cls] : t.economy}</span>
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-600">
                  {s.dep} <ArrowRight className="h-3 w-3" /> {s.arr}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[12px] font-semibold">Rp {t.number(isTrain ? s.price : [1240000, 890000, 765000][s.id - 1])}</p>
                <p className="text-[10px] text-emerald-600">{t.pickSeat}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 02 Seat map ---------- */

function SeatView({
  t,
  train,
  seat,
  onSeat,
  onNext,
}: {
  t: DemoCopy;
  train: (typeof schedules)[number];
  seat: string;
  onSeat: (s: string) => void;
  onNext: () => void;
}) {
  const rows = [1, 2, 3, 4];
  return (
    <div className="flex h-full flex-col">
      <AppBar right={<span>{t.chooseSeat}</span>} />
      <div className="grid flex-1 grid-cols-1 gap-4 overflow-hidden px-4 py-3 sm:grid-cols-[1.25fr_1fr] sm:px-5">
        <div className="rounded-xl bg-zinc-50 p-3">
          <div className="mb-3 flex h-8 items-center justify-center rounded-md bg-zinc-200/80 text-zinc-400">
            <Train className="h-4 w-4" />
          </div>
          <div className="space-y-2">
            {rows.map((r) => (
              <div key={r} className="flex items-center justify-center gap-1.5">
                {seatLetters.map((l, i) => {
                  const code = `EKS-${r}${l}`;
                  const taken = occupied.has(code);
                  const active = seat === code;
                  return (
                    <React.Fragment key={code}>
                      {i === 3 && <span className="w-3 sm:w-5" aria-hidden />}
                      <button
                        type="button"
                        disabled={taken}
                        onClick={() => onSeat(code)}
                        aria-label={t.seatLabel(code, taken)}
                        className={`flex h-7 w-7 items-center justify-center rounded-[5px] font-mono text-[9px] transition-all sm:h-8 sm:w-8 ${
                          taken
                            ? "cursor-not-allowed bg-zinc-300 text-zinc-500"
                            : active
                            ? "scale-105 cursor-pointer bg-emerald-500 text-white shadow-md"
                            : "cursor-pointer border-2 border-zinc-300 bg-white text-zinc-500 hover:bg-emerald-100"
                        }`}
                      >
                        {r}
                        {l}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-3 text-[10px] text-zinc-500">
            <Legend className="border-2 border-zinc-300 bg-white" label={t.free} />
            <Legend className="bg-emerald-500" label={t.chosen} />
            <Legend className="bg-zinc-300" label={t.taken} />
          </div>
        </div>

        <div className="hidden flex-col justify-between rounded-xl border border-zinc-200 p-3.5 sm:flex">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-400">{t.summary}</p>
            <p className="mt-1 text-[13px] font-semibold">{train.name}</p>
            <p className="text-[11px] text-zinc-500">{t[train.cls]} · {t.day}</p>
            <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
              <span>{train.dep} SGU</span>
              <span className="h-px flex-1 mx-2 bg-zinc-200" />
              <span>{train.arr} ML</span>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-zinc-50 px-2.5 py-2 text-[11px]">
              <span className="text-zinc-500">{t.seat}</span>
              <motion.span key={seat} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-mono font-semibold">
                {seat}
              </motion.span>
            </div>
          </div>
          <button
            type="button"
            onClick={onNext}
            className="mt-3 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-zinc-900 py-2 text-[11.5px] font-medium text-white transition-opacity hover:opacity-90"
          >
            {t.pay} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`h-3 w-3 rounded-[3px] ${className}`} />
      {label}
    </span>
  );
}

/* ---------- 03 E-ticket ---------- */

function TicketView({
  t,
  train,
  seat,
}: {
  t: DemoCopy;
  train: (typeof schedules)[number];
  seat: string;
}) {
  // Deterministic barcode bars (no Math.random, so server and client match)
  const bars = useMemo(
    () => Array.from({ length: 54 }, (_, i) => ((i * 7 + 3) % 5) + 1),
    []
  );
  return (
    <div className="flex h-full flex-col">
      <AppBar right={<span>{t.myBookings}</span>} />
      <div className="flex flex-1 items-start justify-center overflow-hidden px-4 py-3 sm:py-4">
        <div className="w-full max-w-[420px] overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between bg-zinc-50 px-4 py-2.5">
            <div>
              <p className="text-[13px] font-semibold">{t.trainTicket}</p>
              <p className="font-mono text-[10px] text-zinc-500">Ref: TL-8F2KQ7</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
              {t.confirmed}
            </span>
          </div>
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-zinc-100">
                  <Train className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold">{train.name}</p>
                  <p className="text-[10.5px] text-zinc-500">{t[train.cls]}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-[18px] font-bold leading-none">{seat}</p>
                <p className="mt-1 text-[10px] text-zinc-500">{t.seatNumber}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg border border-dashed border-zinc-300 p-3">
              <div>
                <p className="text-[10px] text-zinc-500">{t.departure}</p>
                <p className="text-[12.5px] font-bold">Surabaya Gubeng</p>
                <p className="font-mono text-[10.5px] text-zinc-600">{train.dep} WIB</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-500">{t.destination}</p>
                <p className="text-[12.5px] font-bold">Malang</p>
                <p className="font-mono text-[10.5px] text-zinc-600">{train.arr} WIB</p>
              </div>
            </div>
            <div className="mt-3 flex h-12 items-center justify-center gap-[2px] rounded-lg bg-zinc-900 px-4">
              {bars.map((w, i) => (
                <span key={i} className="h-7 bg-white" style={{ width: `${w}px` }} />
              ))}
            </div>
            <p className="mt-1.5 text-center text-[9.5px] text-zinc-400">
              {t.checkIn}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 04 Admin ---------- */

const sold = [18, 26, 22, 34, 31, 42, 39, 51, 47, 58, 55, 64];
const booked = [10, 14, 17, 15, 22, 21, 28, 26, 31, 30, 37, 41];

function toPath(values: number[], w: number, h: number) {
  const max = 70;
  return values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - (v / max) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function AdminView({ t }: { t: DemoCopy }) {
  return (
    <div className="flex h-full">
      <aside className="hidden w-36 shrink-0 border-r border-zinc-100 bg-zinc-50/70 p-3 sm:block">
        <p className="mb-3 text-[12px] font-semibold">TravelLink</p>
        {t.menu.map((item, i) => (
          <p
            key={item}
            className={`mb-0.5 rounded-md px-2 py-1.5 text-[11px] ${
              i === 0 ? "bg-zinc-900 text-white" : "text-zinc-500"
            }`}
          >
            {item}
          </p>
        ))}
      </aside>
      <div className="flex-1 overflow-hidden p-4">
        <p className="text-[13px] font-semibold">Dashboard</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            [t.totalSold, t.number(1284), "+12%"],
            [t.revenue, t.revenueValue, "+8%"],
            [t.totalBooked, "912", "+5%"],
          ].map(([k, v, d]) => (
            <div key={k} className="rounded-lg border border-zinc-200 p-2.5">
              <p className="truncate text-[9.5px] text-zinc-500">{k}</p>
              <p className="mt-0.5 text-[14px] font-bold leading-tight sm:text-[15px]">{v}</p>
              <p className="flex items-center gap-1 text-[9.5px] text-emerald-600">
                <TrendingUp className="h-3 w-3" /> {d}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-zinc-200 p-3">
          <div className="mb-2 flex items-center justify-between text-[10.5px]">
            <span className="font-medium">{t.sales}</span>
            <span className="flex items-center gap-3 text-zinc-500">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> {t.sold}
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> {t.booked}
              </span>
            </span>
          </div>
          <svg viewBox="0 0 300 110" className="h-[110px] w-full sm:h-[150px] lg:h-[200px]" preserveAspectRatio="none" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="0" x2="300" y1={i * 36 + 2} y2={i * 36 + 2} stroke="#f0f0f2" strokeWidth="1" />
            ))}
            <motion.path
              d={toPath(sold, 300, 106)}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
            <motion.path
              d={toPath(booked, 300, 106)}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.15, ease: "easeOut" }}
            />
          </svg>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[10px] text-zinc-400">
          <Users className="h-3 w-3" /> {t.sample}
        </p>
      </div>
    </div>
  );
}
