"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DeleteStory from "./DeleteStory";

export default function HomePage() {
  const [completedStories, setCompletedStories] = useState([]);
  const [ongoingStories, setOngoingStories] = useState([]);
  const [storyToDelete, setStoryToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(""); // "completed" or "ongoing"
  const router = useRouter();

  // Delete story functions
  const confirmDelete = () => {
    if (deleteType === "completed") {
      setCompletedStories((prev) =>
        prev.filter((s) => s.id !== storyToDelete.id)
      );
    } else if (deleteType === "ongoing") {
      setOngoingStories((prev) =>
        prev.filter((s) => s.id !== storyToDelete.id)
      );
    }
    setStoryToDelete(null);
  };
  const cancelDelete = () => setStoryToDelete(null);

  // Continue story
  const continueStory = (story) => {
    sessionStorage.setItem("ongoingStory", JSON.stringify(story));
    router.push("/StoryPage");
  };

  const StoryCard = ({ story, type }) => (
    <div
      className="terminal-border relative"
      style={{ transition: "all 0.3s ease", paddingRight: "50px" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 0 20px rgba(255, 255, 255, 0.15)";
        e.currentTarget.style.transform = "scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <div className="terminal-content">
        <h3
          style={{ color: "#e5e5e5", fontSize: "1.3rem", marginBottom: "10px" }}
        >
          {story.title}
        </h3>
        <p style={{ color: "#999", fontSize: "1rem", marginBottom: "10px" }}>
          {story.description}
        </p>
        <span
          style={{ color: "#777", fontSize: "0.95rem", fontStyle: "italic" }}
        >
          You play as: <span style={{ color: "#ccc" }}>{story.character}</span>
        </span>

        {/* Buttons */}
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            className="text-red-500 hover:text-red-600 text-lg transition-all duration-200 hover:scale-125"
            onClick={() => {
              setStoryToDelete(story);
              setDeleteType(type);
            }}
          >
            🗑
          </button>
          {type === "ongoing" && (
            <button
              className="text-green-500 hover:text-green-600 text-lg transition-all duration-200 hover:scale-125"
              onClick={() => continueStory(story)}
            >
              ▶
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        padding: "20px",
        paddingTop: "120px", // space for navbar
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      <div className="terminal-border" style={{ maxWidth: "95%" }}>
        <div className="terminal-content">
          <h2 className="terminal-title">USER DASHBOARD</h2>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Completed Stories */}
            <div className="terminal-border">
              <div className="terminal-content">
                <h3 className="terminal-title" style={{ fontSize: "1.5rem" }}>
                  COMPLETED STORIES
                </h3>
                {completedStories.length === 0 ? (
                  <p>&gt; No completed stories yet.</p>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(300px, 1fr))",
                      gap: "20px",
                      marginTop: "15px",
                    }}
                  >
                    {completedStories.map((story) => (
                      <StoryCard
                        key={story.id}
                        story={story}
                        type="completed"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Ongoing Stories */}
            <div className="terminal-border">
              <div className="terminal-content">
                <h3 className="terminal-title" style={{ fontSize: "1.5rem" }}>
                  ONGOING STORIES
                </h3>
                {ongoingStories.length === 0 ? (
                  <p>&gt; No ongoing stories yet.</p>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(300px, 1fr))",
                      gap: "20px",
                      marginTop: "15px",
                    }}
                  >
                    {ongoingStories.map((story) => (
                      <StoryCard key={story.id} story={story} type="ongoing" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {storyToDelete && (
        <DeleteStory
          storyTitle={storyToDelete.title}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}
