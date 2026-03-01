import { useState } from "react";

const initialData = {
  finders: [
    {
      id: "f1",
      name: "Marcel Ekwere",
      avatar: "ME",
      specialty: "Tech Roles",
      location: "Lagos, NG",
      verified: true,
      bio: "10+ years placing engineers at top firms across Africa and Europe.",
    },
    {
      id: "f2",
      name: "Shannon Okaigbe",
      avatar: "SO",
      specialty: "Creative & Design",
      location: "Abuja, NG",
      verified: true,
      bio: "Boutique recruiter specializing in UX/UI and brand design talent.",
    },
    {
      id: "f3",
      name: "John Henry",
      avatar: "JH",
      specialty: "Finance & Banking",
      location: "London, UK",
      verified: false,
      bio: "Former investment banker turned headhunter. I know what firms want.",
    },
    {
      id: "f4",
      name: "Nsikak Ikot",
      avatar: "NI",
      specialty: "Healthcare",
      location: "Nairobi, KE",
      verified: true,
      bio: "Connecting medical professionals with life-changing opportunities.",
    },
  ],
  seekers: [
    { id: "s1", name: "Prince Darlington", avatar: "PD" },
    { id: "s2", name: "Ying Yang", avatar: "YY" },
    { id: "s3", name: "Daniel Zaza", avatar: "DZ" },
    { id: "s4", name: "Fatima Amaka", avatar: "FA" },
    { id: "s5", name: "Leo Denis", avatar: "LD" },
  ],
  reviews: [
    {
      id: "r1",
      seekerId: "s2",
      finderId: "f1",
      rating: 5,
      comment:
        "Marcel secured me a senior role in under 3 weeks. Incredible communication throughout.",
      date: "2026-01-12",
    },
    {
      id: "r2",
      seekerId: "s3",
      finderId: "f1",
      rating: 3,
      comment:
        "Good network but took longer than promised. Got there eventually.",
      date: "2026-01-28",
    },
    {
      id: "r3",
      seekerId: "s1",
      finderId: "f2",
      rating: 5,
      comment:
        "Shannon genuinely understood my portfolio and matched me with a perfect studio.",
      date: "2025-12-05",
    },
    {
      id: "r4",
      seekerId: "s4",
      finderId: "f2",
      rating: -2,
      comment:
        "Ghosted me for two weeks after the initial call. Very frustrating.",
      date: "2026-02-01",
    },
    {
      id: "r5",
      seekerId: "s5",
      finderId: "f3",
      rating: 4,
      comment: "John is blunt but effective. Prepped me well for interviews.",
      date: "2025-11-20",
    },
    {
      id: "r6",
      seekerId: "s1",
      finderId: "f3",
      rating: -4,
      comment:
        "Submitted my CV without permission to firms I'd already approached. Unacceptable.",
      date: "2026-01-08",
    },
    {
      id: "r7",
      seekerId: "s2",
      finderId: "f4",
      rating: 5,
      comment:
        "Nsikak is the best. He advocated for me and negotiated a 20% higher salary.",
      date: "2025-12-18",
    },
    {
      id: "r8",
      seekerId: "s3",
      finderId: "f4",
      rating: 2,
      comment: "Nice person, limited network in my specific niche.",
      date: "2026-01-30",
    },
  ],
};

const RATING_CONFIG = {
  "-5": { label: "Harmful", color: "#ef4444", bg: "#fef2f2" },
  "-4": { label: "Terrible", color: "#f97316", bg: "#fff7ed" },
  "-3": { label: "Bad", color: "#f59e0b", bg: "#fffbeb" },
  "-2": { label: "Poor", color: "#eab308", bg: "#fefce8" },
  "-1": { label: "Below Avg", color: "#84cc16", bg: "#f7fee7" },
  0: { label: "Neutral", color: "#6b7280", bg: "#f9fafb" },
  1: { label: "Okay", color: "#22c55e", bg: "#f0fdf4" },
  2: { label: "Decent", color: "#10b981", bg: "#ecfdf5" },
  3: { label: "Good", color: "#14b8a6", bg: "#f0fdfa" },
  4: { label: "Great", color: "#3b82f6", bg: "#eff6ff" },
  5: { label: "Excellent", color: "#8b5cf6", bg: "#f5f3ff" },
};

function getRatingDisplay(r) {
  return RATING_CONFIG[String(Math.round(r))] || RATING_CONFIG["0"];
}

const AVATAR_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f59e0b",
  "#3b82f6",
  "#10b981",
];

function getColor(id) {
  return AVATAR_COLORS[id.charCodeAt(id.length - 1) % AVATAR_COLORS.length];
}

// ── Avatar ─────────────────────────────────────────────────────────────────────
function Avatar({ initials, size = 40, color = "#6366f1" }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 700,
        fontSize: size * 0.35,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

// ── StarScore ──────────────────────────────────────────────────────────────────
function StarScore({ score, compact = false }) {
  const cfg = getRatingDisplay(score);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: compact ? "2px 8px" : "4px 12px",
        borderRadius: 20,
        background: cfg.bg,
        color: cfg.color,
        fontWeight: 700,
        fontSize: compact ? 12 : 14,
      }}
    >
      <span>
        {score > 0 ? "+" : ""}
        {score.toFixed(1)}
      </span>
      {!compact && <span style={{ fontWeight: 400 }}>{cfg.label}</span>}
    </div>
  );
}

// ── RatingPicker ───────────────────────────────────────────────────────────────
function RatingPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(null);
  const display = hovered !== null ? hovered : value;
  const config = display !== null ? getRatingDisplay(display) : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div
        style={{
          display: "flex",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {Array.from({ length: 11 }, (_, i) => i - 5).map((n) => {
          const isSelected = value === n;
          const isHovered = hovered === n;
          const cfg = getRatingDisplay(n);
          return (
            <button
              key={n}
              onClick={() => onChange(n)}
              onMouseEnter={() => setHovered(n)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                border: "2px solid",
                borderColor: isSelected || isHovered ? cfg.color : "#e5e7eb",
                background: isSelected || isHovered ? cfg.bg : "#fff",
                color: isSelected || isHovered ? cfg.color : "#6b7280",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.15s",
                transform: isHovered ? "scale(1.15)" : "scale(1)",
              }}
            >
              {n > 0 ? `+${n}` : n}
            </button>
          );
        })}
      </div>
      {config && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            borderRadius: 20,
            background: config.bg,
            color: config.color,
            fontWeight: 600,
            fontSize: 13,
            width: "fit-content",
          }}
        >
          <span style={{ fontSize: 16 }}>
            {display > 0
              ? "★".repeat(Math.abs(display))
              : display < 0
                ? "✕".repeat(Math.abs(display))
                : "—"}
          </span>
          {config.label}
        </div>
      )}
    </div>
  );
}

// ── ReviewCard ─────────────────────────────────────────────────────────────────
function ReviewCard({ review, seekers, currentSeekerId }) {
  const seeker = seekers.find((s) => s.id === review.seekerId);
  const cfg = getRatingDisplay(review.rating);
  const isOwn = review.seekerId === currentSeekerId;

  return (
    <div
      style={{
        background: isOwn ? "#fafaf9" : "#fff",
        border: `1px solid ${isOwn ? cfg.color + "44" : "#f3f4f6"}`,
        borderRadius: 12,
        padding: 16,
        position: "relative",
      }}
    >
      {isOwn && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            fontSize: 11,
            fontWeight: 600,
            color: "#8b5cf6",
            background: "#f5f3ff",
            padding: "2px 8px",
            borderRadius: 20,
          }}
        >
          Your Review
        </div>
      )}
      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Avatar
          initials={seeker ? seeker.avatar : "?"}
          size={34}
          color={getColor(review.seekerId)}
        />
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#111827" }}>
            {seeker ? seeker.name : "Unknown"}
          </div>
          <div style={{ fontSize: 12, color: "#9ca3af" }}>
            {new Date(review.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <div
            style={{
              background: cfg.bg,
              color: cfg.color,
              fontWeight: 800,
              fontSize: 15,
              padding: "4px 10px",
              borderRadius: 8,
              border: `1px solid ${cfg.color}33`,
            }}
          >
            {review.rating > 0 ? `+${review.rating}` : review.rating}
          </div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.6 }}>
        {review.comment}
      </p>
    </div>
  );
}

// ── FinderCard ─────────────────────────────────────────────────────────────────
function FinderCard({
  finder,
  reviews,
  seekers,
  currentSeekerId,
  onReview,
  onView,
}) {
  const finderReviews = reviews.filter((r) => r.finderId === finder.id);
  const avg = finderReviews.length
    ? finderReviews.reduce((sum, r) => sum + r.rating, 0) / finderReviews.length
    : null;
  const alreadyReviewed = finderReviews.some(
    (r) => r.seekerId === currentSeekerId,
  );

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #f3f4f6",
        borderRadius: 16,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.2s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)")
      }
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <Avatar
          initials={finder.avatar}
          size={48}
          color={getColor(finder.id)}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>
              {finder.name}
            </span>
            {finder.verified && (
              <span
                style={{
                  fontSize: 11,
                  background: "#eff6ff",
                  color: "#3b82f6",
                  padding: "2px 6px",
                  borderRadius: 20,
                  fontWeight: 600,
                }}
              >
                ✓ Verified
              </span>
            )}
          </div>
          <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>
            {finder.specialty} · {finder.location}
          </div>
        </div>
        {avg !== null && <StarScore score={avg} />}
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "#4b5563", lineHeight: 1.6 }}>
        {finder.bio}
      </p>
      <div style={{ fontSize: 13, color: "#9ca3af" }}>
        💬 {finderReviews.length} review{finderReviews.length !== 1 ? "s" : ""}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={() => onView(finder)}
          style={{
            flex: 1,
            padding: "8px 0",
            borderRadius: 10,
            border: "1px solid #e5e7eb",
            background: "#fff",
            color: "#374151",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          View Reviews
        </button>
        <button
          onClick={() => onReview(finder)}
          disabled={alreadyReviewed}
          style={{
            flex: 1,
            padding: "8px 0",
            borderRadius: 10,
            border: "none",
            background: alreadyReviewed ? "#f3f4f6" : "#6366f1",
            color: alreadyReviewed ? "#9ca3af" : "#fff",
            fontWeight: 600,
            fontSize: 14,
            cursor: alreadyReviewed ? "not-allowed" : "pointer",
          }}
        >
          {alreadyReviewed ? "✓ Reviewed" : "Write Review"}
        </button>
      </div>
    </div>
  );
}

// ── RatingDistribution ─────────────────────────────────────────────────────────
function RatingDistribution({ finderReviews }) {
  const avg = finderReviews.length
    ? finderReviews.reduce((sum, r) => sum + r.rating, 0) / finderReviews.length
    : null;

  const dist = {};
  for (let i = -5; i <= 5; i++) dist[i] = 0;
  finderReviews.forEach((r) => {
    if (dist[r.rating] !== undefined) dist[r.rating]++;
  });

  if (avg === null)
    return <p style={{ color: "#9ca3af", fontSize: 14 }}>No reviews yet.</p>;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#111827" }}>
          {avg > 0 ? "+" : ""}
          {avg.toFixed(1)}
        </div>
        <div style={{ fontSize: 12, color: "#9ca3af" }}>
          {finderReviews.length} review{finderReviews.length !== 1 ? "s" : ""}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        {[5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5].map((n) => {
          const count = dist[n] || 0;
          const pct = finderReviews.length
            ? (count / finderReviews.length) * 100
            : 0;
          const cfg = getRatingDisplay(n);
          return (
            <div
              key={n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 3,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: cfg.color,
                  fontWeight: 600,
                  width: 22,
                  textAlign: "right",
                }}
              >
                {n > 0 ? `+${n}` : n}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 6,
                  background: "#f3f4f6",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    background: cfg.color,
                    borderRadius: 3,
                    transition: "width 0.5s",
                  }}
                />
              </div>
              <span style={{ fontSize: 11, color: "#9ca3af", width: 14 }}>
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────────
function Modal({
  modal,
  data,
  currentSeekerId,
  currentSeeker,
  form,
  setForm,
  onClose,
  onSubmit,
}) {
  const finderReviews = data.reviews.filter(
    (r) => r.finderId === modal.finder.id,
  );
  const sortedReviews = [...finderReviews].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 20,
          width: "100%",
          maxWidth: 540,
          maxHeight: "85vh",
          overflow: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: "20px 24px 16px",
            borderBottom: "1px solid #f3f4f6",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Avatar
            initials={modal.finder.avatar}
            size={44}
            color={getColor(modal.finder.id)}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>
              {modal.finder.name}
            </div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>
              {modal.finder.specialty}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              marginLeft: "auto",
              background: "#f3f4f6",
              border: "none",
              borderRadius: 8,
              width: 32,
              height: 32,
              cursor: "pointer",
              fontSize: 16,
              color: "#6b7280",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "20px 24px" }}>
          {modal.type === "review" ? (
            <>
              <h3
                style={{
                  margin: "0 0 6px",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                Write a Review
              </h3>
              <p style={{ margin: "0 0 18px", fontSize: 13, color: "#6b7280" }}>
                Reviewing as{" "}
                <strong>{currentSeeker ? currentSeeker.name : ""}</strong>
              </p>
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: 600,
                    fontSize: 14,
                    marginBottom: 10,
                    color: "#374151",
                  }}
                >
                  Rating (−5 to +5)
                </label>
                <RatingPicker
                  value={form.rating}
                  onChange={(v) => setForm((f) => ({ ...f, rating: v }))}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: 600,
                    fontSize: 14,
                    marginBottom: 8,
                    color: "#374151",
                  }}
                >
                  Your Experience
                </label>
                <textarea
                  value={form.comment}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, comment: e.target.value }))
                  }
                  placeholder="Describe your experience working with this finder..."
                  rows={4}
                  style={{
                    width: "100%",
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    padding: "10px 12px",
                    fontSize: 14,
                    resize: "vertical",
                    fontFamily: "inherit",
                    color: "#111827",
                    boxSizing: "border-box",
                    outline: "none",
                    lineHeight: 1.6,
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={onClose}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    background: "#fff",
                    color: "#374151",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={onSubmit}
                  style={{
                    flex: 2,
                    padding: "10px 0",
                    borderRadius: 10,
                    border: "none",
                    background: "#6366f1",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  Submit Review
                </button>
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  paddingBottom: 18,
                  borderBottom: "1px solid #f3f4f6",
                  marginBottom: 18,
                }}
              >
                <RatingDistribution finderReviews={finderReviews} />
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {sortedReviews.length === 0 ? (
                  <p
                    style={{
                      color: "#9ca3af",
                      fontSize: 14,
                      textAlign: "center",
                      padding: 20,
                    }}
                  >
                    Be the first to leave a review!
                  </p>
                ) : (
                  sortedReviews.map((r) => (
                    <ReviewCard
                      key={r.id}
                      review={r}
                      seekers={data.seekers}
                      currentSeekerId={currentSeekerId}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("finders");
  // Default to the first seeker as the "logged in" user
  const [currentSeekerId] = useState("s1");
  const [modal, setModal] = useState(null); // { type: "review" | "view", finder }
  const [form, setForm] = useState({ rating: 0, comment: "" });
  const [toast, setToast] = useState(null);

  const currentSeeker = data.seekers.find((s) => s.id === currentSeekerId);
  const myReviews = data.reviews.filter((r) => r.seekerId === currentSeekerId);

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function openReviewModal(finder) {
    setForm({ rating: 0, comment: "" });
    setModal({ type: "review", finder });
  }

  function openViewModal(finder) {
    setModal({ type: "view", finder });
  }

  function submitReview() {
    if (!form.comment.trim()) {
      showToast("Please write a comment before submitting.", "error");
      return;
    }
    const newReview = {
      id: `r${Date.now()}`,
      seekerId: currentSeekerId,
      finderId: modal.finder.id,
      rating: form.rating,
      comment: form.comment.trim(),
      date: new Date().toISOString().split("T")[0],
    };
    setData((d) => ({ ...d, reviews: [...d.reviews, newReview] }));
    setModal(null);
    showToast("Review submitted successfully!");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f9fafb",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #f3f4f6",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 18, color: "#111827" }}>
          🔍 FinderRate
        </div>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Avatar
            initials={currentSeeker ? currentSeeker.avatar : "?"}
            size={32}
            color={getColor(currentSeekerId)}
          />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>
            {currentSeeker ? currentSeeker.name : ""}
          </span>
        </div>
      </div>

      {/* Body */}
      <div
        style={{ maxWidth: 960, margin: "0 auto", padding: "24px 24px 60px" }}
      >
        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: 4,
            background: "#f3f4f6",
            borderRadius: 12,
            padding: 4,
            marginBottom: 24,
            width: "fit-content",
          }}
        >
          {[
            ["finders", "🔍 Browse Finders"],
            ["my-reviews", "📝 My Reviews"],
          ].map(([tab, label]) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "8px 20px",
                borderRadius: 9,
                border: "none",
                background: activeTab === tab ? "#fff" : "transparent",
                color: activeTab === tab ? "#111827" : "#6b7280",
                fontWeight: activeTab === tab ? 700 : 500,
                fontSize: 14,
                cursor: "pointer",
                boxShadow:
                  activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Browse Finders Tab */}
        {activeTab === "finders" && (
          <>
            <div style={{ marginBottom: 20 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                }}
              >
                Find Your Recruiter
              </h1>
              <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 14 }}>
                Rate finders from −5 to +5 based on your experience
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {data.finders.map((f) => (
                <FinderCard
                  key={f.id}
                  finder={f}
                  reviews={data.reviews}
                  seekers={data.seekers}
                  currentSeekerId={currentSeekerId}
                  onReview={openReviewModal}
                  onView={openViewModal}
                />
              ))}
            </div>
          </>
        )}

        {/* My Reviews Tab */}
        {activeTab === "my-reviews" && (
          <>
            <div style={{ marginBottom: 20 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                }}
              >
                My Reviews
              </h1>
              <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 14 }}>
                All reviews submitted as{" "}
                {currentSeeker ? currentSeeker.name : ""}
              </p>
            </div>
            {myReviews.length === 0 ? (
              <div
                style={{ textAlign: "center", padding: 60, color: "#9ca3af" }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
                <div style={{ fontWeight: 600, fontSize: 16 }}>
                  No reviews yet
                </div>
                <div style={{ fontSize: 14, marginTop: 4 }}>
                  Browse finders and share your experience
                </div>
              </div>
            ) : (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {myReviews.map((r) => {
                  const finder = data.finders.find((f) => f.id === r.finderId);
                  return (
                    <div
                      key={r.id}
                      style={{
                        background: "#fff",
                        border: "1px solid #f3f4f6",
                        borderRadius: 14,
                        padding: 16,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 10,
                        }}
                      >
                        <Avatar
                          initials={finder ? finder.avatar : "?"}
                          size={36}
                          color={getColor(r.finderId)}
                        />
                        <div>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 15,
                              color: "#111827",
                            }}
                          >
                            {finder ? finder.name : "Unknown"}
                          </div>
                          <div style={{ fontSize: 12, color: "#9ca3af" }}>
                            {finder ? finder.specialty : ""}
                          </div>
                        </div>
                        <div style={{ marginLeft: "auto" }}>
                          <StarScore score={r.rating} />
                        </div>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 14,
                          color: "#374151",
                          lineHeight: 1.6,
                        }}
                      >
                        {r.comment}
                      </p>
                      <div
                        style={{ fontSize: 12, color: "#d1d5db", marginTop: 8 }}
                      >
                        {new Date(r.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <Modal
          modal={modal}
          data={data}
          currentSeekerId={currentSeekerId}
          currentSeeker={currentSeeker}
          form={form}
          setForm={setForm}
          onClose={() => setModal(null)}
          onSubmit={submitReview}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            background: toast.type === "error" ? "#ef4444" : "#22c55e",
            color: "#fff",
            padding: "12px 24px",
            borderRadius: 12,
            fontWeight: 600,
            fontSize: 14,
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            zIndex: 200,
            whiteSpace: "nowrap",
          }}
        >
          {toast.type === "success" ? "✓" : "✕"} {toast.msg}
        </div>
      )}
    </div>
  );
}
