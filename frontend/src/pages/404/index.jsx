import { Link, useLocation, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        background: "#0B1220",
        color: "#E5E7EB",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 640,
          border: "1px solid #1F2937",
          borderRadius: 12,
          padding: 32,
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          background:
            "linear-gradient(180deg, rgba(17,24,39,0.4) 0%, rgba(11,18,32,0.4) 100%)",
        }}
      >
        <div style={{ marginBottom: 12, letterSpacing: 2, fontWeight: 800 }}>
          <span style={{ fontSize: 14, color: "#94A3B8" }}>ERROR</span>
        </div>
        <div
          style={{
            fontSize: 80,
            lineHeight: 1,
            fontWeight: 800,
            color: "#94A3B8",
            textShadow: "0 2px 14px rgba(2,6,23,0.6)",
          }}
        >
          404
        </div>
        <h1
          style={{
            margin: "12px 0 8px",
            fontSize: 24,
            fontWeight: 700,
            color: "#E5E7EB",
          }}
        >
          Page not found
        </h1>
        <p style={{ margin: 0, color: "#94A3B8", fontSize: 14 }}>
          We couldn’t find the page you’re looking for.
        </p>
        <div
          style={{
            marginTop: 8,
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            color: "#9CA3AF",
            fontSize: 12,
          }}
        >
          <span style={{ opacity: 0.7 }}>Path:</span> {location.pathname}
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 24,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: "10px 16px",
              background: "transparent",
              color: "#E5E7EB",
              border: "1px solid #334155",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Go back
          </button>
          <Link
            to="/"
            style={{
              padding: "10px 16px",
              background: "#1F2937",
              color: "#E5E7EB",
              border: "1px solid #334155",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
