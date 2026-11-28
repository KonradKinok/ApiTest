import { lazy } from "react";
import { Route, Routes } from "react-router";
import { LayoutPage } from "../pages/LayoutPage/LayoutPage";
import { LayoutApiPage } from "../pages/LayoutApiPage/LayoutApiPage";
import { LayoutKrsApi } from "../pages/LayoutKrsApi/LayoutKrsApi";
//HomePage
const HomePage = lazy(() => import("../pages/HomePage/HomePage"));
const ApiLegalRegulationPolishPage = lazy(
  () =>
    import("../pages/ApiLegalRegulationPolishPage/ApiLegalRegulationPolishPage"),
);
const DisplayLegalActs = lazy(
  () => import("../pages/DisplayLegalActs/DisplayLegalActs"),
);
//KRS
const KrsApiPage = lazy(() => import("../pages/KrsApiPage/KrsApiPage"));
const KrsApiChildPage = lazy(
  () => import("../pages/KrsApiChildPage/KrsApiChildPage"),
);
//OtherPages
// const NotFoundPage = lazy(() => import("../pages/NotFoundPage/NotFoundPage"));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LayoutPage />}>
        <Route index element={<HomePage />} />
        <Route element={<LayoutApiPage />}>
          <Route
            path="api-legal-regulation-polish-page"
            element={<ApiLegalRegulationPolishPage />}
          />
          <Route
            path="display-legal-regulation-polish-page"
            element={<DisplayLegalActs />}
          />
        </Route>
        <Route element={<LayoutKrsApi />}>
          <Route path="krs-api-page" element={<KrsApiPage />} />
          <Route path="krs-api-child-page" element={<KrsApiChildPage />} />
        </Route>

        {/* <Route path="*" element={<NotFoundPage />} /> */}
      </Route>
    </Routes>
  );
}
