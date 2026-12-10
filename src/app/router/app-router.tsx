import { Fragment, lazy, useEffect, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router";
import { AppShell } from "../../components/layout/app-shell";
import { utilities } from "../../config/utilities";
import { DashboardPage } from "../../features/dashboard/dashboard-page";

const UtilityPlaceholder = lazy(() =>
  import("../../features/placeholder/utility-placeholder").then((module) => ({
    default: module.UtilityPlaceholder,
  })),
);

const ManualPage = lazy(() =>
  import("../../features/manual/manual-page").then((module) => ({
    default: module.ManualPage,
  })),
);

const SettingsPage = lazy(() =>
  import("../../features/workspace/settings-page").then((module) => ({
    default: module.SettingsPage,
  })),
);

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

const UnitsPage = lazy(() =>
  import("../../features/units/units-page").then((module) => ({
    default: module.UnitsPage,
  })),
);

const TimePage = lazy(() =>
  import("../../features/time/time-page").then((module) => ({
    default: module.TimePage,
  })),
);

const DatePage = lazy(() =>
  import("../../features/date/date-page").then((module) => ({
    default: module.DatePage,
  })),
);

const PasswordPage = lazy(() =>
  import("../../features/password/password-page").then((module) => ({
    default: module.PasswordPage,
  })),
);

const ColorsPage = lazy(() =>
  import("../../features/colors/colors-page").then((module) => ({
    default: module.ColorsPage,
  })),
);

const ContrastCheckerPage = lazy(() =>
  import("../../features/colors/contrast-checker-page").then((module) => ({
    default: module.ContrastCheckerPage,
  })),
);

const MegapixelsPage = lazy(() =>
  import("../../features/megapixels/megapixels-page").then((module) => ({
    default: module.MegapixelsPage,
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
        <Route path="manual" element={<ManualPage />} />
        <Route
          path="convert/currency"
          element={
            <SearchParamKey>
              <CurrencyPage />
            </SearchParamKey>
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
        <Route path="photo/exif" element={<ImageMetadataPage />} />
        <Route path="video/metadata" element={<UtilityPlaceholder />} />
        <Route path="video/exposure" element={<ExposurePlannerPage />} />
        <Route path="photo/strip" element={<ImageStripPage />} />
        <Route path="photo/megapixels" element={<MegapixelsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<UtilityPlaceholder />} />
      </Route>
    </Routes>
  );
}
