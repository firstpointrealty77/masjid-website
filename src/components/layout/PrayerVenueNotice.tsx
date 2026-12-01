"use client";

import { useEffect, useRef } from "react";
import styles from "./PrayerVenueNotice.module.css";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=10562%20Providence%20Rd%20W%2C%20Charlotte%2C%20NC%2028277";

export function PrayerVenueNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <>
    <aside
      aria-labelledby="prayer-venue-notice-title"
      className="border-b border-[#D4A447]/60 bg-[#FFF3D6] text-[#0A3A34]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div>
          <h2 id="prayer-venue-notice-title" className="text-base font-semibold sm:text-lg">
            Jumu&rsquo;ah &mdash; Back at Our Usual Venue
          </h2>
          <p className="mt-1 text-sm leading-relaxed">
            10562 Providence Rd W, Charlotte, NC 28277
          </p>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
            className="min-h-11 text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View prayer update
          </button>
        </div>
        <div className="shrink-0">
          <p className="text-sm font-semibold">Khutbah Begins</p>
          <p className="text-xl font-bold tabular-nums">1:00 PM</p>
          <p className="mt-1 text-sm">
            Jumu&rsquo;ah Salah begins at <strong className="tabular-nums">1:25 PM</strong>
          </p>
        </div>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions to 10562 Providence Road West (opens in a new tab)"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#0A3A34] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#125449] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A3A34]"
        >
          Get Directions <span aria-hidden="true" className="ml-2">&rarr;</span>
        </a>
      </div>
    </aside>
    <dialog
      ref={dialogRef}
      className={styles.notice}
      aria-labelledby="return-prayer-title"
      aria-describedby="return-prayer-details"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-[#F3D789]">Important Prayer Update</p>
        <button
          type="button"
          aria-label="Close prayer update"
          onClick={() => dialogRef.current?.close()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4A447] text-2xl text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D789]"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <h2 id="return-prayer-title" className="mt-3 text-xl font-semibold sm:text-2xl">
        Jumu&rsquo;ah &mdash; Back at Our Usual Venue
      </h2>
      <div id="return-prayer-details">
        <p className="mt-4 text-base font-semibold leading-relaxed">
          10562 Providence Rd W<br />Charlotte, NC 28277
        </p>
        <p className="mt-4 text-sm font-semibold text-[#F3D789]">Khutbah Begins</p>
        <p className="text-2xl font-bold tabular-nums text-[#F3D789]">1:00 PM</p>
        <p className="mt-1 text-base">Jumu&rsquo;ah Salah begins at <strong>1:25 PM</strong></p>
        <p className="mt-4 text-sm leading-relaxed text-[#DCEBE4]">
          Please join us at our usual Providence Rd W venue for Friday Jumu&rsquo;ah.
        </p>
      </div>
      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to 10562 Providence Road West (opens in a new tab)"
        className="mt-5 flex min-h-11 items-center justify-center rounded-lg bg-[#F3D789] px-5 py-3 font-semibold text-[#0A3A34] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D789]"
      >
        Get Directions
      </a>
    </dialog>
    </>
  );
}
