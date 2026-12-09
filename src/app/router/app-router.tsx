import { Route, Routes } from "react-router";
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

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="favorites" element={<UtilityPlaceholder />} />
        <Route path="manual" element={<ManualPage />} />
        <Route path="convert/currency" element={<UtilityPlaceholder />} />
        <Route path="convert/units" element={<UnitsPage />} />
        <Route path="convert/time" element={<TimePage />} />
        <Route path="utils/date" element={<DatePage />} />
        <Route path="utils/password" element={<PasswordPage />} />
        <Route path="utils/colors" element={<ColorsPage />} />
        <Route path="utils/contrast" element={<ContrastCheckerPage />} />
        <Route path="photo/exif" element={<UtilityPlaceholder />} />
        <Route path="photo/strip" element={<UtilityPlaceholder />} />
        <Route path="photo/megapixels" element={<MegapixelsPage />} />
        <Route path="settings" element={<UtilityPlaceholder />} />
        <Route path="*" element={<UtilityPlaceholder />} />
      </Route>
    </Routes>
  );
}
