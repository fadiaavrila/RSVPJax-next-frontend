"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import HeroBanner from "./components/HeroBanner";
import MemberCard, { type MemberType } from "./components/MemberCard";
import RSVPForm from "./components/RSVPForm";
import SuccessMessage from "./components/SuccessMessage";

interface SuccessData {
  nama: string;
  memberType: MemberType;
  id: number;
}

export default function Home() {
  const [selectedMember, setSelectedMember] = useState<MemberType | null>(null);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);

  const handleMemberSelect = (type: MemberType) => {
    setSelectedMember(type);
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  const handleSuccess = (data: { nama: string; memberType: MemberType; id: number }) => {
    setSuccessData(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setSuccessData(null);
    setSelectedMember(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {successData && (
        <SuccessMessage
          nama={successData.nama}
          memberType={successData.memberType}
          registrationId={successData.id}
          onClose={handleReset}
        />
      )}

      <HeroBanner />

      <section className="section" id="pilih-member">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Langkah 1</span>
            <h2 className="section-title">Pilih Kategori Member</h2>
            <p className="section-description">
              Pilih paket yang sesuai dengan kebutuhanmu
            </p>
          </div>

          <div className="member-grid">
            <MemberCard
              type="VIP"
              selected={selectedMember === "VIP"}
              onSelect={handleMemberSelect}
            />
            <MemberCard
              type="Reguler"
              selected={selectedMember === "Reguler"}
              onSelect={handleMemberSelect}
            />
          </div>
        </div>
      </section>

      <div ref={formSectionRef}>
        {selectedMember ? (
          <RSVPForm
            memberType={selectedMember}
            onSuccess={handleSuccess}
            onChangeMember={() => {
              setSelectedMember(null);
              document.getElementById("pilih-member")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        ) : (
          <section
            style={{
              padding: "60px 24px",
              backgroundColor: "var(--background-section)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "32px 48px",
                borderRadius: 16,
                border: "1px dashed #ccc",
                color: "var(--text-muted)",
                background: "var(--card-bg)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
                <line x1="9" y1="12" x2="15" y2="12" />
                <line x1="9" y1="16" x2="13" y2="16" />
              </svg>
              <span style={{ fontSize: 14 }}>
                Pilih kategori member di atas untuk mengisi form RSVP
              </span>
            </div>
          </section>
        )}
      </div>

      <footer className="footer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <p>
          &copy; 2026 <strong>JaxLab</strong>. All rights reserved.
        </p>
        <Link href="/admin" style={{ fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'none', opacity: 0.6 }}>
          Admin Dashboard
        </Link>
      </footer>
    </>
  );
}
