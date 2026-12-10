import { Fragment, lazy, Suspense, useEffect, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router";
import { AppShell } from "../../components/layout/app-shell";
import { utilities } from "../../config/utilities";
import { DatePage } from "../../features/date/date-page";
import { DashboardPage } from "../../features/dashboard/dashboard-page";
import { ColorsPage } from "../../features/colors/colors-page";
import { ContrastCheckerPage } from "../../features/colors/contrast-checker-page";
import { MegapixelsPage } from "../../features/megapixels/megapixels-page";
import { PasswordPage } from "../../features/password/password-page";
import { UtilityPlaceholder } from "../../features/placeholder/utility-placeholder";
import { ManualPage } from "../../features/manual/manual-page";
import { TimePage } from "../../features/time/time-page";
import { UnitsPage } from "../../features/units/units-page";
import { Spinner } from "../../components/ui/spinner";
import { FavoritesPage } from "../../features/workspace/favorites-page";
import { HistoryPage } from "../../features/workspace/history-page";
import { SettingsPage } from "../../features/workspace/settings-page";

const ExposurePlannerPage = lazy(() =>
  import("../../features/video-exposure/exposure-planner-page").then(
    (module) => ({
      default: module.ExposurePlannerPage,
    }),
  ),
);

const CurrencyPage = lazy(() =>
  import("../../features/currency/currency-page").then((module) => ({
    default: module.CurrencyPage,
  })),
);

const ImageMetadataPage = lazy(() =>
  import("../../features/image-metadata/image-metadata-page").then(
    (module) => ({
      default: module.ImageMetadataPage,
    }),
  ),
);

const ImageStripPage = lazy(() =>
  import("../../features/image-strip/image-strip-page").then((module) => ({
    default: module.ImageStripPage,
  })),
);

function SearchParamKey({ children }: { children: ReactNode }) {
  const location = useLocation();
  return <Fragment key={location.key}>{children}</Fragment>;
}

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const utility = utilities.find(({ path }) => path === pathname);
    const title =
      pathname === "/"
        ? "XinKit — Free Online Utility Toolkit"
        : utility
          ? `${utility.name} | XinKit`
          : "Page not found | XinKit";
    const description =
      pathname === "/"
        ? "A free, privacy-first online toolkit for currency and unit conversion, time and date calculations, passwords, colors, and image metadata."
        : (utility?.description ??
          "Explore free, privacy-first online tools with XinKit.");

    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [pathname]);

  return null;
}

export function AppRouter() {
  return (
    <Routes>
      <Route
        element={
          <>
            <RouteMetadata />
            <AppShell />
          </>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="manual" element={<ManualPage />} />
        <Route
          path="convert/currency"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center p-6">
                  <Spinner label="Loading currency conversion" />
                </div>
              }
            >
              <SearchParamKey>
                <CurrencyPage />
              </SearchParamKey>
            </Suspense>
          }
        />
        <Route
          path="convert/units"
          element={
            <SearchParamKey>
              <UnitsPage />
            </SearchParamKey>
          }
        />
        <Route
          path="convert/time"
          element={
            <SearchParamKey>
              <TimePage />
            </SearchParamKey>
          }
        />
        <Route
          path="utils/date"
          element={
            <SearchParamKey>
              <DatePage />
            </SearchParamKey>
          }
        />
        <Route
          path="utils/password"
          element={
            <SearchParamKey>
              <PasswordPage />
            </SearchParamKey>
          }
        />
        <Route path="utils/colors" element={<ColorsPage />} />
        <Route path="utils/contrast" element={<ContrastCheckerPage />} />
        <Route
          path="photo/exif"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center p-6">
                  <Spinner label="Loading image metadata inspector" />
                </div>
              }
            >
              <ImageMetadataPage />
            </Suspense>
          }
        />
        <Route path="video/metadata" element={<UtilityPlaceholder />} />
        <Route
          path="video/exposure"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center p-6">
                  <Spinner label="Loading exposure planner" />
                </div>
              }
            >
              <ExposurePlannerPage />
            </Suspense>
          }
        />
        <Route
          path="photo/strip"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center p-6">
                  <Spinner label="Loading metadata removal" />
                </div>
              }
            >
              <ImageStripPage />
            </Suspense>
          }
        />
        <Route path="photo/megapixels" element={<MegapixelsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<UtilityPlaceholder />} />
      </Route>
    </Routes>
  );
}
