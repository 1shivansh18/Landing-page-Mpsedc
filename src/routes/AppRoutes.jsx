import { Navigate, Route, Routes, useParams } from "react-router-dom";
import HomePage from "../component/home/HomePage";
import NotFoundPage from "../component/pages/NotFoundPage";
import {
  getInnerPageByLegacyPath,
  innerPages,
} from "../data/innerPages";
import pageComponents from "./pageComponents";

function LegacyPageRedirect() {
  const { slug } = useParams();
  const page = getInnerPageByLegacyPath(`/pages/${slug}`);

  return page ? <Navigate to={page.path} replace /> : <NotFoundPage />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {innerPages.map((page) => {
        const PageComponent = pageComponents[page.title];
        if (!PageComponent) {
          throw new Error(`No route component found for "${page.title}".`);
        }

        return (
          <Route
            key={page.path}
            path={page.path}
            element={<PageComponent />}
          />
        );
      })}
      <Route path="/pages/:slug" element={<LegacyPageRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
