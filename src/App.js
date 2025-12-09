import { useState, useEffect, useCallback } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { hydrateAll } from "./features/formData/formDataSlice";
import { resetAll } from "./redux/actions";

import Sidebar from "./components/Layout/Sidebar";
import AIChat from "./components/Layout/AIChat";
import MainContent from "./components/Layout/MainContent";
import { initializeRow } from "./features/formData/formDataSlice";

// Stage Screens
import Stage0 from "./pages/Stage0";
import Stage1 from "./pages/Stage1";
import Stage2 from "./pages/Stage2";
import Stage3 from "./pages/Stage3";
import Stage4 from "./pages/Stage4";
import Stage5 from "./pages/Stage5";
import Stage6 from "./pages/Stage6";
import Stage7 from "./pages/Stage7";

// import Login
import Login from "./pages/Login";

const AUTO_LOGOUT_MINUTES = 15; // change as needed
const TIMEOUT = AUTO_LOGOUT_MINUTES * 60 * 1000;

export default function App() {
  const dispatch = useDispatch();

  const [activeStage, setActiveStage] = useState("stage0");

  const [user, setUser] = useState(null); // <-- logged-in user

  const formData = useSelector((state) => state.formData);

  const resetAllData = () => {
    // 🔥 Remove cached frontend data
    //localStorage.removeItem("sapFormData");
    //localStorage.removeItem("loggedInUser");
    sessionStorage.removeItem("loggedInUser");

    // 🔥 Reset all Redux state
    dispatch(resetAll());

    // 🔥 Optionally refresh UI
    //window.location.reload();
};

  const handleLogout = useCallback(() => {
    //localStorage.removeItem("loggedInUser");
    //sessionStorage.removeItem("loggedInUser");
    localStorage.removeItem("sapFormData");

    dispatch(resetAll());
    setUser(null);
  }, [dispatch]);

  /*const handleLogout = useCallback(async () => {
    if (user) {
      // Save all data to DB before logout
      await fetch("http://localhost:4000/api/stages/saveAll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, formData }),
      });
    }

    localStorage.clear();
    sessionStorage.clear();
    window.location.reload();
  }, [user, formData]);*/


  useEffect(() => {
    if (!user) return;

    let timeoutId;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        handleLogout();
        alert("You have been logged out due to inactivity.");
      }, TIMEOUT);
    };

    // Listen for user activity
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);
    window.addEventListener("scroll", resetTimer);

    resetTimer(); // start timer

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("scroll", resetTimer);
    };
  }, [user, handleLogout]);

  useEffect(() => {
    const savedUser =
      JSON.parse(localStorage.getItem("loggedInUser")) ||
      JSON.parse(sessionStorage.getItem("loggedInUser"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleLoginSuccess = async (data) => {
    setUser(data.user);

    const res = await fetch(`http://localhost:4000/api/stages/${data.user.id}`);

    if (!res.ok) {
      console.error("Failed to load stage data");
      return;
    }

    const json = await res.json();

    if (json.data) {
      /*const allStages = json.data; // { stage0: { rowId: {...} }, stage1: {...} }

      Object.entries(allStages).forEach(([stageId, rows]) => {
        Object.entries(rows).forEach(([rowId, rowData]) => {
          dispatch(
            initializeRow({
              stageId,
              rowId,
              data: rowData,
            })
          );
        });
      });*/

      dispatch(hydrateAll(json.data));
    }
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // ... existing layout (Sidebar + stages) below
  const renderStage = () => {
    switch (activeStage) {
      case "stage0":
        return <Stage0 userId={user.id} />;
      case "stage1":
        return <Stage1 userId={user.id} />;
      case "stage2":
        return <Stage2 userId={user.id} />;
      case "stage3":
        return <Stage3 userId={user.id} />;
      case "stage4":
        return <Stage4 userId={user.id} />;
      case "stage5":
        return <Stage5 userId={user.id} />;
      case "stage6":
        return <Stage6 userId={user.id} />;
      case "stage7":
        return <Stage7 userId={user.id} />;
      default:
        return <Stage0 userId={user.id} />;
    }
  };

  return (
    <Container fluid className="vh-100 p-0">
      <Row className="h-100 g-0">

        {/* LEFT COLUMN → SIDEBAR */}
        <Col xs={12} md={3} lg={2} className="sidebar-wrapper">
          <Sidebar
            activeStage={activeStage}
            onChangeStage={setActiveStage}
            onLogout={handleLogout}
            resetAllData={resetAllData}
          />
        </Col>

        {/* MIDDLE COLUMN → STAGE INPUTS */}
        <Col xs={12} md={6} lg={7} className="middle-panel">
          <MainContent>{renderStage()}</MainContent>
        </Col>

        {/* RIGHT COLUMN → AI CHAT ASSISTANT */}
        <Col xs={12} md={3} lg={3} className="ai-panel">
          <AIChat />
        </Col>

      </Row>
    </Container>
  );
}