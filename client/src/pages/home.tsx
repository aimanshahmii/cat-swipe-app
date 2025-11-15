import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import type { Cat, LikedCat } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Heart, X, RotateCcw, Sparkles, PawPrint } from "lucide-react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { queryClient, apiRequest } from "@/lib/queryClient";

function getOrCreateSessionId(): string {
  let sessionId = localStorage.getItem("cat-swipe-session");
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    localStorage.setItem("cat-swipe-session", sessionId);
  }
  return sessionId;
}

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [sessionId] = useState(getOrCreateSessionId);

  const { data, isLoading } = useQuery<{ cats: Cat[] }>({
    queryKey: ["/api/cats"],
  });

  const { data: savedLikedCats } = useQuery<{ likedCats: LikedCat[] }>({
    queryKey: ["/api/liked-cats", sessionId],
  });

  const saveLikedCatMutation = useMutation({
    mutationFn: async (cat: Cat) => {
      const res = await apiRequest("POST", `/api/liked-cats`, {
        id: cat.id,
        imageUrl: cat.imageUrl,
        sessionId,
      });
      return await res.json();
    },
  });

  const clearLikedCatsMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("DELETE", `/api/liked-cats/${sessionId}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/liked-cats", sessionId] });
    },
  });

  useEffect(() => {
    if (savedLikedCats?.likedCats && savedLikedCats.likedCats.length > 0) {
      const catsList: Cat[] = savedLikedCats.likedCats.map(lc => ({
        id: lc.id,
        imageUrl: lc.imageUrl,
        liked: true,
      }));
      setLikedCats(catsList);
      setShowSummary(true);
    }
  }, [savedLikedCats]);

  const cats = data?.cats || [];
  const currentCat = cats[currentIndex];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    
    if (Math.abs(info.offset.x) > threshold) {
      const direction = info.offset.x > 0 ? "right" : "left";
      handleSwipe(direction);
    }
  };

  const handleSwipe = (direction: "left" | "right") => {
    if (exitDirection) return;
    
    setExitDirection(direction);
    
    if (direction === "right" && currentCat) {
      setLikedCats(prev => [...prev, currentCat]);
      saveLikedCatMutation.mutate(currentCat);
    }

    const isLastCat = currentIndex >= cats.length - 1;

    setTimeout(() => {
      if (isLastCat) {
        setShowSummary(true);
      } else {
        setCurrentIndex(prev => prev + 1);
      }
      setExitDirection(null);
      x.set(0);
    }, 300);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setLikedCats([]);
    setShowSummary(false);
    setExitDirection(null);
    clearLikedCatsMutation.mutate();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showSummary || exitDirection) return;
      
      if (e.key === "ArrowLeft") {
        handleSwipe("left");
      } else if (e.key === "ArrowRight") {
        handleSwipe("right");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, cats.length, showSummary, exitDirection]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent" />
          <p className="text-lg font-semibold text-foreground">Loading adorable cats...</p>
        </div>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-auto">
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 md:mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 flex items-center justify-center gap-3 flex-wrap" data-testid="text-summary-title">
              You loved {likedCats.length} {likedCats.length === 1 ? "cat" : "cats"}!
              <PawPrint className="w-10 h-10 text-primary" />
            </h1>
            {likedCats.length === 0 ? (
              <p className="text-lg text-muted-foreground mb-8">
                No cats captured your heart this time. Maybe try again?
              </p>
            ) : (
              <p className="text-lg text-muted-foreground mb-8">
                Here are your favorite feline friends
              </p>
            )}
          </motion.div>

          {likedCats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {likedCats.map((cat, index) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative aspect-square rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  data-testid={`img-liked-cat-${index}`}
                >
                  <img
                    src={cat.imageUrl}
                    alt={`Liked cat ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </motion.div>
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleReset}
              className="px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              data-testid="button-start-over"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Start Over
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentCat) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl font-semibold text-foreground">No more cats!</p>
          <Button onClick={handleReset} data-testid="button-reset">
            Start Over
          </Button>
        </div>
      </div>
    );
  }

  const dragMultiplier = exitDirection ? (exitDirection === "right" ? 1 : -1) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="relative z-10 pt-6 pb-4 px-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2" data-testid="text-app-title">
            <PawPrint className="w-7 h-7 text-primary" />
            Paws & Preferences
          </h1>
          <div className="text-sm font-semibold bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm" data-testid="text-counter">
            {currentIndex + 1} / {cats.length}
          </div>
        </div>
      </header>

      {/* Card Stack Container */}
      <div className="flex-1 flex items-center justify-center px-4 pb-32">
        <div className="relative w-full max-w-md" style={{ height: "65vh", maxHeight: "520px" }}>
          {/* Next card preview (behind) */}
          {cats[currentIndex + 1] && (
            <div
              className="absolute inset-0 rounded-3xl overflow-hidden"
              style={{
                transform: "scale(0.95) translateY(10px)",
                filter: "brightness(0.9)",
                zIndex: 0,
              }}
            >
              <img
                src={cats[currentIndex + 1].imageUrl}
                alt="Next cat"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Current card */}
          <motion.div
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing"
            style={{
              x: exitDirection ? dragMultiplier * 400 : x,
              rotate: exitDirection ? dragMultiplier * 25 : rotate,
              opacity,
              zIndex: 1,
            }}
            drag={!exitDirection ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={exitDirection ? {
              x: dragMultiplier * 400,
              rotate: dragMultiplier * 25,
              opacity: 0,
            } : {}}
            transition={{ duration: 0.3, ease: "easeOut" }}
            data-testid="card-current-cat"
          >
            <img
              src={currentCat.imageUrl}
              alt="Cat to swipe"
              className="w-full h-full object-cover pointer-events-none select-none"
              draggable={false}
            />

            {/* Swipe indicators */}
            <motion.div
              className="absolute top-8 right-8 bg-primary text-primary-foreground px-6 py-3 rounded-2xl text-2xl font-bold rotate-12 border-4 border-primary-foreground"
              style={{
                opacity: likeOpacity,
              }}
            >
              LIKE
            </motion.div>
            <motion.div
              className="absolute top-8 left-8 bg-destructive text-destructive-foreground px-6 py-3 rounded-2xl text-2xl font-bold -rotate-12 border-4 border-destructive-foreground"
              style={{
                opacity: nopeOpacity,
              }}
            >
              NOPE
            </motion.div>

            {/* Cat Fact */}
            {currentCat.fact && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-6 pt-12">
                <p className="text-white text-sm md:text-base leading-relaxed" data-testid="text-cat-fact">
                  {currentCat.fact}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 pb-8 pt-4 bg-gradient-to-t from-white/90 to-transparent backdrop-blur-sm">
        <div className="max-w-md mx-auto px-4 flex items-center justify-center gap-6">
          <Button
            size="icon"
            variant="destructive"
            className="rounded-full shadow-xl scale-[2.5] md:scale-[3] transition-all"
            onClick={() => handleSwipe("left")}
            disabled={!!exitDirection}
            data-testid="button-dislike"
            aria-label="Dislike cat"
          >
            <X className="w-5 h-5" />
          </Button>

          <Button
            size="icon"
            className="rounded-full shadow-xl scale-[2.5] md:scale-[3] transition-all animate-pulse"
            onClick={() => handleSwipe("right")}
            disabled={!!exitDirection}
            data-testid="button-like"
            aria-label="Like cat"
          >
            <Heart className="w-5 h-5" fill="currentColor" />
          </Button>
        </div>
      </div>
    </div>
  );
}
