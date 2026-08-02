import { useEffect, useRef, useState } from "react";
import hpbd from "./assets/hpbd.jpeg";
import env from "./assets/env1.png";
import letter from "./assets/letter.png";
import image23 from "./assets/23.png";
import image12 from "./assets/12.png";
import image07 from "./assets/07.png";
import image25 from "./assets/25.png";
import image09 from "./assets/09.png";
import image10 from "./assets/10.png";
const MUSIC_URL = "https://www.youtube.com/watch?v=3k42p2jHq9E";
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "40px",
    justifyContent: "center",
    alignItems: "flex-start",
  }}
>
  <iframe
    width="360"
    height="203"
    src="https://www.youtube.com/embed/QgM0BnfF91Y"
    title=""
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    style={{
      borderRadius: "18px",
      border: "none",
      boxShadow: "0 12px 30px rgba(0,0,0,.15)",
    }}
  />
  <iframe
    width="360"
    height="203"
    src="https://www.youtube.com/embed/-z0kdsATNHo"
    title="Second video"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    style={{
      borderRadius: "18px",
      border: "none",
      boxShadow: "0 12px 30px rgba(0,0,0,.15)",
    }}
  />
</div>
function App() {
  const [opened, setOpened] = useState(false);
  const [openLetter, setOpenLetter] = useState(false);
  const [pullLetter, setPullLetter] = useState(false);
  const [line1, setLine1] = useState(false);
  const [line2, setLine2] = useState(false);
  const [line3, setLine3] = useState(false);
  const [page, setPage] = useState(1);
  const [albumOpen, setAlbumOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [youtubeEmbedUrl, setYoutubeEmbedUrl] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
const [dayCount, setDayCount] = useState(0);
const targetDays = 8035; // ngày Thành Đạt được sinh ra

useEffect(() => {
  if (page !== 2) return;
  let start = 0;
  const duration = 1800; // ms, 0
  const stepTime = 16;
  const steps = duration / stepTime;
  const increment = targetDays / steps;

  const timer = setInterval(() => {
    start += increment;
    if (start >= targetDays) {
      setDayCount(targetDays);
      clearInterval(timer);
    } else {
      setDayCount(Math.floor(start));
    }
  }, stepTime);

  return () => clearInterval(timer);
}, [page]);
  const handleTurnPage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setPage(2);
      setIsTransitioning(false);
    }, 500);
  };

  const handleTurnToMemory = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setPage(3);
      setActivePhoto(0);
      setIsTransitioning(false);
    }, 500);
  };

  const handleFlipPhoto = (newIndex: number, direction: "next" | "prev") => {
    setFlipDirection(direction);
    setIsFlipping(true);
    setTimeout(() => {
      setActivePhoto(newIndex);
      setIsFlipping(false);
    }, 450);
  };

  const memories = [
    {
      src: image12,
      title: "0487",
      note: `Bạch trà thanh hoan vô biệt sự
Ngã tại đẳng phong dã đẳng nhĩ
Khổ tửu chiết liễu kim tương ly
Vô nguyệt vô phong dã vô nhĩ`,
      story: `/vergissmeinnicht/
    (tiếng đức) - xin đừng quên tôi`,
    },
    {
      src: image07,
      title: "32069",
      note: ".",
      story: `Tôi mong khi em đi qua thời niên thiếu phong sương, đi
      qua vạn buổi chiều tắt nắng, lúc trở gót có người vì em thắp đèn,
      có người chờ em về nhà.`,
    },
    {
      src: image09,
      title: "1711",
      note: ".",
      story: `NGC2237 - số hiệu của tinh vân Hoa Hồng, đoá hoa hồng vĩnh viễn không bao giờ tàn lụi.
Là sự lãng mạn vĩnh hằng mà ta cất giấu trong vũ trụ cho người.`,
    },
    {
      src: image25,
      title: "1920",
      note: ".",
      story: `Nguyện cho người trăng tròn hạnh phúc
trăng khuyết bình an
đi qua xuân thu bốn mùa đều an nhiên tự tại`
    },
  ];

  const showPrevPhoto = () => {
    const newIndex = activePhoto === 0 ? memories.length - 1 : activePhoto - 1;
    handleFlipPhoto(newIndex, "prev");
  };

  const showNextPhoto = () => {
    const newIndex = activePhoto === memories.length - 1 ? 0 : activePhoto + 1;
    handleFlipPhoto(newIndex, "next");
  };

  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;

    const trimmed = url.trim();
    const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
    const shortMatch = trimmed.match(/youtu\.be\/([^?/]+)/);
    const id = watchMatch?.[1] || shortMatch?.[1];

    if (!id) return null;

    return `https://www.youtube.com/embed/${id}?autoplay=1&controls=0&loop=1&playlist=${id}`;
  };

  const playBirthdaySound = () => {
    if (typeof window === "undefined") return;

    const musicUrl = MUSIC_URL;
    const isYouTubeUrl = musicUrl.includes("youtube.com") || musicUrl.includes("youtu.be");

    if (isYouTubeUrl) {
      const embedUrl = getYouTubeEmbedUrl(musicUrl);
      if (embedUrl) {
        setYoutubeEmbedUrl(embedUrl);
      }
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(musicUrl);
    audioRef.current = audio;
    audio.volume = 0.4;
    audio.loop = true;

    void audio.play().catch(() => {});
  };

  useEffect(() => {
    if (albumOpen) {
      playBirthdaySound();
    } else {
      setYoutubeEmbedUrl(null);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    }
  }, [albumOpen]);

  const handleOpenAlbum = () => {
    setAlbumOpen(true);
  };

  const handleCloseAlbum = () => {
    setAlbumOpen(false);
  };

  const sparkles = [
    { top: "15%", left: "20%", size: "8px", delay: "0s" },
    { top: "25%", left: "70%", size: "10px", delay: "0.8s" },
    { top: "40%", left: "35%", size: "6px", delay: "0.15s" },
    { top: "65%", left: "80%", size: "9px", delay: "0.22s" },
    { top: "75%", left: "15%", size: "7px", delay: "0.8s" },
    { top: "55%", left: "55%", size: "11px", delay: "0.8s" },
  ];

  return (
    <>
      <style>{`
        @keyframes sparkleFade {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(0px);
          }
          40% {
            opacity: 1;
            transform: scale(1.2) translateY(-8px);
          }
          100% {
            opacity: 0;
            transform: scale(0.4) translateY(-20px);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes floatCard {
          0%, 100% {
            transform: translateY(0px) rotate(-0.15deg);
          }
          50% {
            transform: translateY(-8px) rotate(0.15deg);
          }
        }
        @keyframes shineText {
          0%, 100% {
            text-shadow: 0 0 4px rgba(255, 255, 255, 0.45);
          }
          50% {
            text-shadow: 0 0 16px rgba(255, 255, 255, 0.85);
          }
        }
        @keyframes sparkleDrift {
          0% {
            opacity: 0;
            transform: translateY(0px) scale(0.8);
          }
          50% {
            opacity: 1;
            transform: translateY(-10px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-20px) scale(0.8);
          }
        }
        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes pageTurnNext {
          0% {
            transform: rotateY(0deg);
          }
          50% {
            transform: rotateY(-110deg);
          }
          100% {
            transform: rotateY(-180deg);
          }
        }
        @keyframes pageTurnPrev {
          0% {
            transform: rotateY(180deg);
          }
          50% {
            transform: rotateY(110deg);
          }
          100% {
            transform: rotateY(0deg);
          }
        }
        @keyframes imageZoom {
          0% {
            opacity: 0;
            transform: scale(0.85);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1.12);
          }
        }
        @keyframes flipCard {
          0% {
            transform: perspective(1000px) rotateY(90deg);
            opacity: 0;
          }
          100% {
            transform: perspective(1000px) rotateY(0deg);
            opacity: 1;
          }
        }
        @keyframes fireworks {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0) scale(0.2);
          }
          20% {
            opacity: 0.9;
            transform: translate3d(0, -8px, 0) scale(0.8);
          }
          60% {
            opacity: 0.5;
            transform: translate3d(0, -20px, 0) scale(1.1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -40px, 0) scale(0.3);
          }
        }
        @keyframes floatNote {
          0%,
          100% {
            transform: translateY(0px) rotate(-1deg);
          }
          50% {
            transform: translateY(-4px) rotate(1deg);
          }
        }
      `}</style>
      {youtubeEmbedUrl && (
        <iframe
          title="birthday-music"
          src={youtubeEmbedUrl}
          allow="autoplay; encrypted-media"
          style={{
            position: "absolute",
            left: "-9999px",
            top: "-9999px",
            width: "1px",
            height: "1px",
            opacity: 0,
            pointerEvents: "none",
          }}
        />
      )}

      {page === 1 && (
        <div style={{ position: "relative", overflow: "hidden" }}>
          {isTransitioning && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 20,
                pointerEvents: "none",
              }}
            >
              {sparkles.map((sparkle, index) => (
                <span
                  key={index}
                  style={{
                    position: "absolute",
                    top: sparkle.top,
                    left: sparkle.left,
                    width: sparkle.size,
                    height: sparkle.size,
                    borderRadius: "50%",
                    background: "white",
                    boxShadow: "0 0 10px #00e1ff, 0 0 20px #ffd6e7",
                    animation: `sparkleFade 0.6s ease-out ${sparkle.delay} forwards`,
                  }}
                />
              ))}
            </div>
          )}
          <div
          style={{
            backgroundImage: `url(${hpbd})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: "50px",
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? "translateY(-20px)" : "translateY(0)",
            transition: "all 0.6s ease",
          }}
        >
          <h1 style={{ color: "#ff69b4" }}>
            To My Favorite Person ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧
          </h1>
          <h2> 🎀 Happy Birthday to u 🎂 </h2>

          <button
            onClick={() => setOpened(true)}
            style={{
              backgroundColor: "#ffb6d9",
              color: "white",
              border: "none",
              borderRadius: "30px",
              padding: "14px 28px",
              fontSize: "20px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 6px 15px rgba(255,105,180,0.3)",
              transition: "0.3s",
            }}
          >
            click me 🎁
          </button>

          {opened && (
            <div
              style={{
                position: "relative",
                width: "250px",
                height: "220px",
                marginTop: "30px",
              }}
            >
              <img
                src={letter}
                alt="letter"
                onClick={() => {
                  if (pullLetter) {
                    setOpenLetter(true);
                    setTimeout(() => setLine1(true), 700);
                    setTimeout(() => setLine2(true), 1700);
                    setTimeout(() => setLine3(true), 2700);
                  }
                }}
                style={{
                  width: openLetter ? "420px" : "170px",
                  position: "absolute",
                  left: openLetter ? "-85px" : "40px",
                  bottom: pullLetter ? "50px" : "0px",
                  transition: "0.8s",
                  cursor: "pointer",
                  zIndex: openLetter ? 5 : 1,
                }}
              />

              {openLetter && (
                <div
                  style={{
                    position: "fixed",
                    lineHeight:"1.1",
                    fontSize:"23px",
                    paddingTop:"90px",
                    top: "70px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "400px",
                    textAlign: "center",
                    zIndex: 100,
                  }}
                >
                  {line1 && <h2> Dấu iu ơiiiiii 💌</h2>}
                  {line2 && (
                    <p>
                      Đây là lần đầu tiên chị code cái này đó,
                      đó giờ không nghĩ mình sẽ tự tay làm cái này lun,
                      dù cũng coá sự giúp đỡ của chatgpt rất nhìu kkk,
                      nhma chị cũng phải mày mò và sửa code liên tục đoá,
                      Dù sao cũng chúc em, tuổi mới sẽ có thêm thật nhiều
                      niềm vui,dù có chuyện gì xảy ra cũng mạnh mẽ
                      vượt qua được, mong e luôn thật hạnh phúc và vui vẻ,
                      nói iu em chắc 100 lần hơn rồi mà e cũng ko coá phản ứng
                      gì hết nên đành thui zậy, c sẽ làm những cái chị muốn để
                      chị không coá gì hối hận nữa.
                    </p>
                  )}
                  {line3 && (
                    <>
                      <p>Wishing you lots of happiness...</p>
                      <button
                        onClick={handleTurnPage}
                        style={{
                          marginTop: "30px",
                          padding: "12px 28px",
                          borderRadius: "30px",
                          border: "none",
                          background: "transparent",
                          color: "#ffb6d9",
                          fontSize: "18px",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                      >
                        ✨ Turn The Page ➜
                      </button>
                    </>
                  )}
                </div>
              )}

              <img
                src={env}
                alt="envelope"
                onClick={() => setPullLetter(true)}
                style={{
                  width: "250px",
                  position: "absolute",
                  left: "0",
                  bottom: "0",
                  cursor: "pointer",
                  zIndex: 2,
                }}
              />
            </div>
          )}
        </div>
      </div>
      )}

      {page === 2 && (
        <div
          style={{
            height: "100vh",
            background: "linear-gradient(135deg, #FDF6EC 0%, #FBF0E4 45%, #F7DCE3 100%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            opacity: 1,
            transform: "translateY(0)",
            transition: "all 0.6s ease",
            padding: "24px",
            fontFamily: "'Comic Sans MS', 'Segoe Print', 'Bradley Hand', cursive",
          }}
        >
          <div
            style={{
              width: "min(92vw, 620px)",
              padding: "28px 24px",
              borderRadius: "24px",
              background: "linear-gradient(160deg, #FBDCE3 0%, #F7C9D4 100%)",
              border: "3px solid rgba(216,138,158,0.5)",
              boxShadow: "0 20px 45px rgba(140,60,90,0.22)",
              textAlign: "center",
              backdropFilter: "blur(6px)",
              position: "relative",
              overflow: "hidden",
              animation: "floatCard 8s ease-in-out infinite",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "10px",
                border: "1px dashed rgba(216,138,158,0.55)",
                borderRadius: "18px",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
              }}
            >
              {['12%', '26%', '42%', '58%', '74%', '88%'].map((left, index) => (
                <span
                  key={index}
                  style={{
                    position: 'absolute',
                    top: `${10 + index * 10}%`,
                    left,
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: '0 0 14px rgba(255, 194, 243, 0.85)',
                    opacity: 0,
                    animation: `sparkleDrift 3.6s ease-in-out ${index * 0.3}s infinite`,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                width: "40px",
                height: "40px",
                borderTop: "3px solid rgba(216,138,158,0.6)",
                borderLeft: "3px solid rgba(216,138,158,0.6)",
                borderRadius: "10px",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "40px",
                height: "40px",
                borderTop: "3px solid rgba(216,138,158,0.6)",
                borderRight: "3px solid rgba(216,138,158,0.6)",
                borderRadius: "10px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                width: "40px",
                height: "40px",
                borderBottom: "3px solid rgba(216,138,158,0.6)",
                borderLeft: "3px solid rgba(216,138,158,0.6)",
                borderRadius: "10px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                width: "40px",
                height: "40px",
                borderBottom: "3px solid rgba(216,138,158,0.6)",
                borderRight: "3px solid rgba(216,138,158,0.6)",
                borderRadius: "10px",
              }}
            />
            <h1 style={{ margin: "0 0 8px", color: "#4A3226", fontSize: "28px", animation: "shineText 3.5s ease-in-out infinite" }}>📸 Your day</h1>
            <h2 style={{ margin: "0 0 20px", color: "#5C4033", fontSize: "20px", letterSpacing: '0.8px' }}>12.07.2004 - 12.07.2026</h2>
           <p
  style={{
    margin: "0 0 20px",
    color: "#E85D8A",
    fontSize: "16px",
    fontFamily: "'Palatino Linotype', 'Book Antiqua', serif",
    letterSpacing: "0.5px",
  }}
>
  ✨ {dayCount.toLocaleString()} ngày Thành Đạt được sinh ra ✨
</p>
            <button
              onClick={handleOpenAlbum}
              style={{
                padding: "16px 24px",
                borderRadius: "8px",
                border: "2px solid rgba(232,93,138,0.4)",
                background: "linear-gradient(135deg, #E85D8A, #F06292)",
                color: "#FFF7F9",
                fontSize: "18px",
                cursor: "pointer",
                boxShadow: "0 8px 18px rgba(140,60,90,0.25)",
                fontFamily: "'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', serif",
                transform: "rotate(-3deg)",
                letterSpacing: "0.6px",
                position: "relative",
                overflow: "hidden",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(event) => {
                (event.currentTarget as HTMLButtonElement).style.transform = 'rotate(-3deg) scale(1.03)';
                (event.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 24px rgba(140,60,90,0.32)';
              }}
              onMouseLeave={(event) => {
                (event.currentTarget as HTMLButtonElement).style.transform = 'rotate(-3deg) scale(1)';
                (event.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 18px rgba(140,60,90,0.25)';
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "4px",
                  border: "1px dashed rgba(255,255,255,0.5)",
                  borderRadius: "6px",
                  pointerEvents: "none",
                }}
              />
              <span style={{ position: "relative", zIndex: 1 }}>✉️ A little gift for u</span>
            </button>
            <button
              onClick={handleTurnToMemory}
              style={{
                marginTop: "16px",
                padding: "10px 20px",
                border: "none",
                background: "transparent",
                color: "#8B5A6B",
                fontSize: "24px",
                cursor: "pointer",
                fontFamily: "'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', serif",
              }}
            >
              → Next
            </button>
          </div>
{albumOpen && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "linear-gradient(135deg, rgba(216,138,158,0.35), rgba(140,60,90,0.45))",
                backdropFilter: "blur(6px)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 200,
                animation: "fadeIn 0.35s ease",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  overflow: "hidden",
                  pointerEvents: "none",
                }}
              >
                {[...Array(18)].map((_, index) => (
                  <span
                    key={index}
                    style={{
                      position: "absolute",
                      left: `${4 + index * 5.5}%`,
                      top: `${10 + (index % 6) * 13}%`,
                      width: index % 2 === 0 ? "8px" : "6px",
                      height: index % 2 === 0 ? "8px" : "6px",
                      borderRadius: "50%",
                      background: index % 3 === 0 ? "#f9a8d4" : index % 3 === 1 ? "#ffd8a8" : "#f7c9d4",
                      boxShadow: "0 0 10px rgba(255,255,255,0.7)",
                      animation: `fireworks 2.2s ease-out ${index * 0.07}s forwards`,
                      opacity: 0,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  width: "min(94vw, 760px)",
                  height: "min(90vh, 640px)",
                  padding: "28px 24px",
                  background: "linear-gradient(135deg, #FDF6EC 0%, #FBF0E4 45%, #F7DCE3 100%)",
                  boxShadow: "0 25px 50px rgba(140,60,90,0.28)",
                  textAlign: "center",
                  animation: "popIn 0.35s ease",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  border: "2px solid rgba(216,138,158,0.5)",
                  borderRadius: "28px",
                }}
              >
                <div
                  style={{
                    width: "min(88vw, 420px)",
                    padding: "16px",
                    borderRadius: "22px",
                    background: "rgba(251,220,227,0.55)",
                    border: "1px solid rgba(216,138,158,0.35)",
                    boxShadow: "inset 0 0 18px rgba(140,60,90,0.1)",
                    backdropFilter: "blur(4px)",
                    marginBottom: "18px",
                  }}
                >
                  <img
                    src={image23}
                    alt="birthday celebration"
                    style={{
                      width: "100%",
                      maxWidth: "360px",
                      borderRadius: "20px",
                      marginBottom: "12px",
                      objectFit: "contain",
                      maxHeight: "430px",
                      boxShadow: "0 10px 24px rgba(232,93,138,0.25)",
                      display: "block",
                      marginLeft: "auto",
                      marginRight: "auto",
                      animation: "imageZoom 0.45s ease-out",
                      border: "3px solid rgba(255,255,255,0.8)",
                    }}
                  />
                </div>
                <h2 style={{ margin: "0 0 10px", color: "#4A3226", maxWidth: "700px", lineHeight: 1.7, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                  🎉 Mong em sẽ đạt được điều em muốn trong tương lai, cảm ơn em vì đã xuất hiện
                  trong cuộc đời chị, dù mối tình này có thể không đi đến cái kết mà chị muốn
                  chị vẫn rất trân trọng và yêu thương em.
                </h2>
                <p style={{ margin: "0 0 20px", color: "#8B5A6B", lineHeight: 1.6 }}>
                  
                </p>
                <button
                  onClick={handleCloseAlbum}
                  style={{
                    padding: "10px 22px",
                    borderRadius: "999px",
                    border: "1px solid rgba(232,93,138,0.4)",
                    background: "linear-gradient(135deg, #E85D8A, #F06292)",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "bold",
                    boxShadow: "0 8px 18px rgba(140,60,90,0.25)",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {page === 3 && (
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #fdf5e6 0%, #f7ead8 45%, #efe0c8 100%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "24px",
            fontFamily: "'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', serif",
          }}
        >
          <div
            style={{
              width: "min(94vw, 860px)",
              padding: "28px 24px",
              borderRadius: "24px",
              background: "rgba(255,250,245,0.95)",
              border: "3px solid rgba(120,80,40,0.35)",
              boxShadow: "0 20px 45px rgba(70,40,20,0.2)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "10px",
                border: "1px dashed rgba(120,80,40,0.3)",
                borderRadius: "18px",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "absolute", top: "18px", right: "20px", fontSize: "24px", animation: "floatNote 2.5s ease-in-out infinite" }}>
              ✨
            </div>
            <div style={{ position: "absolute", top: "40px", left: "24px", fontSize: "22px", animation: "floatNote 2.8s ease-in-out infinite" }}>
              𓇼 ⋆.˚ 𓆉 𓆝 𓆡⋆.˚ 𓇼
            </div>

            <div style={{ textAlign: "center", marginBottom: "18px" }}>
              <p style={{ margin: "0 0 4px", color: "#8f5c2f", fontSize: "15px" }}> ₊˚⊹♡🍰🍓♡⊹˚₊ </p>
              <h2 style={{ margin: "0", color: "#7a4b2a", fontSize: "24px" }}>📸 ⋆. 𐙚˚࿔ BTĐ12072004 𝜗𝜚˚⋆🫧𓇼𓏲*ੈ✩‧₊˚🎐</h2>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "16px" }}>
              <button
                onClick={showPrevPhoto}
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(120,80,40,0.25)",
                  background: "#fff8ec",
                  color: "#7a4b2a",
                  cursor: "pointer",
                }}
              >
                ← Prev
              </button>
              <button
                onClick={showNextPhoto}
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(120,80,40,0.25)",
                  background: "#fff8ec",
                  color: "#7a4b2a",
                  cursor: "pointer",
                }}
              >
                Next →
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
              <div
                style={{
                  position: "relative",
                  padding: "14px 14px 42px 14px",
                  background: "#fffdf8",
                  border: "1px solid rgba(120,80,40,0.18)",
                  borderRadius: "10px",
                  boxShadow: "0 12px 24px rgba(120,80,40,0.16)",
                  transform: "rotate(-1deg)",
                  animation: "popIn 0.35s ease",
                  maxWidth: "360px",
                }}
              >
                <div style={{ position: "absolute", top: "8px", right: "10px", fontSize: "18px" }}>📷</div>
                <div
                  style={{
                    width: "100%",
                    height: "260px",
                    perspective: "1200px",
                  }}
                >
                  <img
                    src={memories[activePhoto].src}
                    alt={`memory-${activePhoto + 1}`}
                    onClick={() => setSelectedMemory(activePhoto)}
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: "260px",
                      objectFit: "contain",
                      borderRadius: "8px",
                      background: "#fff8f0",
                      display: "block",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
                      animation: isFlipping
                        ? flipDirection === "next"
                          ? "pageTurnNext 0.45s ease forwards"
                          : "pageTurnPrev 0.45s ease forwards"
                        : "none",
                      transformStyle: "preserve-3d",
                      cursor: "pointer",
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "70%",
                    height: "12px",
                    background: "rgba(120,80,40,0.15)",
                    borderRadius: "999px",
                    filter: "blur(2px)",
                  }}
                />
              </div>
            </div>

            <div style={{ textAlign: "center", marginBottom: "12px" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 14px",
                  borderRadius: "999px",
                  background: "#fff4dc",
                  border: "1px dashed #c58f5a",
                  transform: "rotate(-1deg)",
                }}
              >
                <strong style={{ color: "#7a4b2a" }}>{memories[activePhoto].title}</strong>
              </div>
            </div>

            <p style={{ margin: "0 0 8px", color: "#7a4b2a", lineHeight: 1.7, textAlign: "center", whiteSpace: "pre-line" }}>
              {memories[activePhoto].note}
            </p>

            <div
              style={{
                borderTop: "1px dashed rgba(120,80,40,0.3)",
                paddingTop: "14px",
                textAlign: "center",
              }}
            >
              <p style={{ margin: "0 0 8px", color: "#8B5A6B", lineHeight: 1.7 }}>
                ✨ Bấm vào từng ảnh để mở lời nhắn nhé
              </p>
              <p style={{ margin: "0", color: "#8f5c2f", fontStyle: "italic" }}>
                “*ੈ✩‧₊˚༺☆༻*ੈ✩‧₊˚”
              </p>
            </div>

            <button
              onClick={() => setPage(2)}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                border: "none",
                background: "transparent",
                color: "#8f5c2f",
                cursor: "pointer",
                fontSize: "16px",
                textDecoration: "underline",
              }}
            >
              ← Back to postcard
            </button>

            <button
              onClick={() => setPage(4)}
              style={{
                marginTop: "12px",
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(120,80,40,0.25)",
                background: "#111111",
                color: "#ffffff",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: "bold",
              }}
            >
              chị muốn hỏi em một điều
            </button>
          </div>

          {selectedMemory !== null && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(60,35,20,0.6)",
                backdropFilter: "blur(3px)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 400,
                padding: "16px",
              }}
            >
              <div
                style={{
                  width: "min(92vw, 520px)",
                  background: "#fffdf8",
                  borderRadius: "20px",
                  padding: "20px",
                  boxShadow: "0 20px 40px rgba(70,40,20,0.25)",
                  border: "2px solid rgba(120,80,40,0.25)",
                  position: "relative",
                  textAlign: "center",
                }}
              >
                <button
                  onClick={() => setSelectedMemory(null)}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    border: "none",
                    background: "transparent",
                    fontSize: "22px",
                    fontFamily : "Georgia, serif",
                    cursor: "pointer",
                    color: "#7a4b2a",
                  }}
                >
                </button>
                <img
                  src={memories[selectedMemory].src}
                  alt={`memory-story-${selectedMemory + 1}`}
                  style={{
                    width: "100%",
                    maxHeight: "260px",
                    objectFit: "cover",
                    borderRadius: "14px",
                    marginBottom: "12px",
                  }}
                />
                <h3 style={{ margin: "0 0 8px", color: "#7a4b2a", fontFamily: "'Handlee', cursive", fontWeight: 600,whiteSpace: "pre-line" }}>{memories[selectedMemory].title}</h3>
                <p style={{ margin: "0", color: "#7a4b2a", lineHeight: 1.8,  fontSize: "20px" }}>{memories[selectedMemory].story}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {page === 4 && (
        <div
          style={{
            minHeight: "100vh",
            background: "#000000",
            color: "#ffffff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
            padding: "24px",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        >
          <img
  src={image10}
  alt="black page image"
  style={{
    width: "280px",
    height: "auto",
    borderRadius: "16px",
    marginBottom: "20px",
  }}
/>
          <h1 style={{ margin: "0 0 12px", fontSize: "42px" }}>Black Page</h1>
          <p style={{ margin: "0 0 24px", fontSize: "18px", color: "#d1d5db", maxWidth: "520px" }}>
            Rốt cuộc mặt trời của Đ là ai? 
            Ai là người đã làm em tổn thương? 
            Từ lúc quen biết nhau đến giờ có khi nào em đã thật sự yêu chị chưa?
          </p>
          <button
            onClick={() => setPage(3)}
            style={{
              padding: "12px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.25)",
              background: "#ffffff",
              color: "#111111",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Back
          </button>
          <button
  onClick={() => setPage(5)}
>
  Continue →
</button>
</div>

)}

{page === 5 && (
  <div
    style={{
      minHeight: "100vh",
      background: "#faf7f2",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
      textAlign: "center",
    }}
  >
    <h1
      style={{
        color: "#7a4b2a",
        fontSize: "42px",
        marginBottom: "20px",
      }}
    >
      🕊 One Last Thing
    </h1>

    <p
      style={{
        maxWidth: "700px",
        lineHeight: 1.9,
        color: "#7a4b2a",
        fontSize: "22px",
        marginBottom: "35px",
      }}
    >
      Thank you for spending your time
      looking through every page.
      I hope this little website
      can make you smile,
      even just for a moment.

      ♡

      <br /><br />

      Chỉ mong khi bài hát này vang lên,
      em sẽ nhớ rằng đã từng có một người
      rất trân trọng khoảng thời gian được gặp em.

      <br /><br />
      Mong mọi điều tốt đẹp nhất sẽ đến với em.
    </p>

  <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "40px",
    justifyContent: "center",
    alignItems: "flex-start",
  }}
>
  <iframe
    width="360"
    height="203"
    src="https://www.youtube.com/embed/QgM0BnfF91Y"
    title=""
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    style={{
      borderRadius: "18px",
      border: "none",
      boxShadow: "0 12px 30px rgba(0,0,0,.15)",
    }}
  />
  <iframe
    width="360"
    height="203"
    src="https://www.youtube.com/embed/-z0kdsATNHo"
    title=""
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    style={{
      borderRadius: "18px",
      border: "none",
      boxShadow: "0 12px 30px rgba(0,0,0,.15)",
    }}
  />
</div>

<button
  onClick={() => setPage(6)}
  style={{
    marginTop: "40px",
    padding: "12px 28px",
    borderRadius: "999px",
    border: "1px solid #c69c6d",
    background: "#fff",
    cursor: "pointer",
    fontSize: "18px"
  }}
>
  🌸 click
</button>
</div>
)}
{page === 6 && (
<div
  style={{
    minHeight: "100vh",
    display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      background: "#faf7f2",
      textAlign: "center"
    }}
  >
    <h1
      style={{
        fontFamily: "'Handlee', cursive",
        fontSize: "60px",
        color: "#7a4b2a",
        lineHeight: 1.5,
    maxWidth: "900px",
    margin: "0 auto 40px",
      }}
    >
  Thank you for being part of my story. 🌙
  <br />
  Maybe someday when you look back,
  <br />
  ♡ you'll remember this 🌷
  <br />
    </h1>
    <p
      style={{
        fontSize: "24px",
        color: "#7a4b2a",
        marginTop: "20px"
      }}
    >
      Mong cho buổi thức đêm của em sẽ đổi về được những điểm số
như mong ước.
Mong cho hoài bão của em cập bến thành công.
Mong cho tinh thần em "chân cứng đá mềm", lúc cần mạnh mẽ sẽ như xương rồng,
lúc cần dịu dàng sẽ nhẹ nhàng như nước mát.
Mong cho em sẽ tìm được người bạn, sẵn sàng đồng hành cùng em 
trong hành trình sắp tới.
Mong cho em an yên ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧ 
Chị yêu em („• ֊ •„)੭ ₍₍⚞(˶˃ ꒳ ˂˶)⚟⁾⁾ 
Cô gái sau này của em sẽ code cái web xịn hơn choa e 
</p>
<button
onClick={() => {
  setPage(1);
  window.scrollTo({ top: 0, behavior: "smooth" });
}}
  style={{
    marginTop: "40px",
    padding: "12px 28px",
    borderRadius: "999px",
    border: "1px solid #c69c6d",
    background: "#fff",
    cursor: "pointer",
    fontSize: "18px",
  }}
>
   Back to the beginning
  
</button>
  </div>
)}
    </>
  );
}

export default App;
