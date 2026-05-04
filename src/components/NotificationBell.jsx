import { useEffect, useRef, useState } from "react";
import { FaBell, FaCheckDouble } from "react-icons/fa";
import {
  getNotifications,
  getUnreadCount,
  markAsRead
} from "../services/notificationService";

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [count, setCount] = useState(0);

  const bellRef = useRef(null);

  const userId = 1;

  const loadData = async () => {
    try {
      const res1 = await getNotifications(userId);
      const res2 = await getUnreadCount(userId);

      const sorted = [...res1.data].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setNotifications(sorted);
      setCount(res2.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, []);

  const handleRead = async (id) => {
    await markAsRead(id);
    loadData();
  };

  const markAllRead = async () => {
    for (const item of notifications) {
      if (!item.read) {
        await markAsRead(item.notificationId);
      }
    }

    loadData();
  };

  const formatTime = (time) => {
    if (!time) return "";

    const date = new Date(time);

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div ref={bellRef} style={{ position: "relative" }}>
      {/* Bell */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          cursor: "pointer",
          fontSize: "24px",
          position: "relative",
          color: "#ffffff",
          transition: "0.3s ease",
          transform: open ? "scale(1.08)" : "scale(1)"
        }}
      >
        <FaBell />

        {count > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-10px",
              background: "#ef4444",
              color: "#ffffff",
              borderRadius: "50%",
              minWidth: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              fontWeight: "700",
              boxShadow: "0 6px 15px rgba(239,68,68,0.35)"
            }}
          >
            {count}
          </span>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "46px",
            width: "390px",
            background: "rgba(255,255,255,0.98)",
            borderRadius: "18px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.28)",
            zIndex: 9999,
            overflow: "hidden",
            animation: "fadeIn 0.2s ease"
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#f8fafc",
              borderBottom: "1px solid #e5e7eb"
            }}
          >
            <span
              style={{
                fontWeight: "800",
                fontSize: "16px",
                color: "#111827"
              }}
            >
              Notifications
            </span>

            {count > 0 && (
              <button
                onClick={markAllRead}
                style={{
                  border: "none",
                  background: "#2563eb",
                  color: "white",
                  padding: "7px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <FaCheckDouble />
                Read All
              </button>
            )}
          </div>

          {/* Body */}
          <div
            style={{
              maxHeight: "430px",
              overflowY: "auto"
            }}
          >
            {notifications.length === 0 ? (
              <div
                style={{
                  padding: "24px",
                  textAlign: "center",
                  color: "#6b7280"
                }}
              >
                No notifications available
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.notificationId}
                  onClick={() => handleRead(item.notificationId)}
                  style={{
                    padding: "15px 16px",
                    borderBottom: "1px solid #f1f5f9",
                    cursor: "pointer",
                    background: item.read ? "#ffffff" : "#eff6ff",
                    transition: "0.25s ease"
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#f8fafc")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = item.read
                      ? "#ffffff"
                      : "#eff6ff")
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "7px"
                    }}
                  >
                    <span
                      style={{
                        fontWeight: "800",
                        color: "#111827",
                        fontSize: "14px"
                      }}
                    >
                      {item.type}
                    </span>

                    {!item.read && (
                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#2563eb"
                        }}
                      />
                    )}
                  </div>

                  <div
                    style={{
                      color: "#374151",
                      fontSize: "14px",
                      lineHeight: "1.45"
                    }}
                  >
                    {item.message}
                  </div>

                  <div
                    style={{
                      marginTop: "8px",
                      fontSize: "12px",
                      color: "#9ca3af"
                    }}
                  >
                    {formatTime(item.createdAt)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;