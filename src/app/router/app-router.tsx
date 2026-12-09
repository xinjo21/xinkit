import { Route, Routes } from "react-router";
import { AppShell } from "../../components/layout/app-shell";
import { DashboardPage } from "../../features/dashboard/dashboard-page";
import { UtilityPlaceholder } from "../../features/placeholder/utility-placeholder";
import { ManualPage } from "../../features/manual/manual-page";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="favorites" element={<UtilityPlaceholder />} />
        <Route path="history" element={<UtilityPlaceholder />} />
        <Route path="manual" element={<ManualPage />} />
        <Route path="convert/currency" element={<UtilityPlaceholder />} />
        <Route path="convert/units" element={<UtilityPlaceholder />} />
        <Route path="convert/time" element={<UtilityPlaceholder />} />
        <Route path="utils/date" element={<UtilityPlaceholder />} />
        <Route path="utils/password" element={<UtilityPlaceholder />} />
        <Route path="photo/exif" element={<UtilityPlaceholder />} />
        <Route path="photo/strip" element={<UtilityPlaceholder />} />
        <Route path="photo/megapixels" element={<UtilityPlaceholder />} />
        <Route path="settings" element={<UtilityPlaceholder />} />
        <Route path="*" element={<UtilityPlaceholder />} />
      </Route>
    </Routes>
  );
}
