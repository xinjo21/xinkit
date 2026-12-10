import { Fragment, lazy, Suspense, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router";
import { AppShell } from "../../components/layout/app-shell";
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

function SearchParamKey({ children }: { children: ReactNode }) {
  const location = useLocation();
  return <Fragment key={location.key}>{children}</Fragment>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="favorites" element={<UtilityPlaceholder />} />
        <Route path="manual" element={<ManualPage />} />
        <Route
          path="convert/currency"
          element={
            <Suspense
              fallback={
                <p className="text-xs text-xinkit-muted" role="status">
                  Loading currency conversion…
                </p>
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
                <p className="text-xs text-xinkit-muted" role="status">
                  Loading image metadata inspector…
                </p>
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
                <p className="text-xs text-xinkit-muted" role="status">
                  Loading exposure planner…
                </p>
              }
            >
              <ExposurePlannerPage />
            </Suspense>
          }
        />
        <Route path="photo/strip" element={<UtilityPlaceholder />} />
        <Route path="photo/megapixels" element={<MegapixelsPage />} />
        <Route path="settings" element={<UtilityPlaceholder />} />
        <Route path="*" element={<UtilityPlaceholder />} />
      </Route>
    </Routes>
  );
}
