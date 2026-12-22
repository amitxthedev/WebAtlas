import { Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import AuthLayout from './components/layout/AuthLayout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';
import GoogleOneTap from './components/auth/GoogleOneTap';
import BlogSiteLayout from './components/blog/BlogSiteLayout';
import ScrollToTop from './components/common/ScrollToTop';
import RouteLoadingBar from './components/common/RouteLoadingBar';
import { ConsentProvider } from './context/ConsentContext.jsx';
import CookieConsentBanner from './components/privacy/CookieConsentBanner.jsx';
import CookiePreferencesModal from './components/privacy/CookiePreferencesModal.jsx';
import HomePage from './pages/HomePage';
import AllListsPage from './pages/AllListsPage';
import ResourceDetailPage from './pages/ResourceDetailPage';
import SavedPage from './pages/SavedPage';
import SubmitResourcePage from './pages/SubmitResourcePage';
import ExplorePage from './pages/ExplorePage';
import CategoryPage from './pages/CategoryPage';
import CollectionsPage from './pages/CollectionsPage';
import CollectionDetailPage from './pages/CollectionDetailPage';
import CommunitiesPage from './pages/CommunitiesPage';
import DailyDiscoveryPage from './pages/DailyDiscoveryPage';
import NewResourcesPage from './pages/NewResourcesPage';
import TrendingPage from './pages/TrendingPage';
import SearchPage from './pages/SearchPage';
import AccountPage from './pages/AccountPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import ChangelogPage from './pages/ChangelogPage';
import NotFoundPage from './pages/NotFoundPage';
import BlogListPage from './pages/blog/BlogListPage';
import BlogArticlePage from './pages/blog/BlogArticlePage';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminResourcesPage from './pages/admin/AdminResourcesPage';
import AdminResourceDetailPage from './pages/admin/AdminResourceDetailPage';
import AdminSubmissionsPage from './pages/admin/AdminSubmissionsPage';
import AdminCollectionsPage from './pages/admin/AdminCollectionsPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminResetPasswordPage from './pages/admin/AdminResetPasswordPage';
import AdminNotificationsPage from './pages/admin/AdminNotificationsPage';
import AdminAuditLogPage from './pages/admin/AdminAuditLogPage';
import AdminSiteHealthPage from './pages/admin/AdminSiteHealthPage';
import AdminSearchInsightsPage from './pages/admin/AdminSearchInsightsPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';
import AdminErrorStatePage from './pages/admin/AdminErrorStatePage';
import AdminGeoMonitoringPage from './pages/admin/AdminGeoMonitoringPage';
import AdminMarketingPage from './pages/admin/AdminMarketingPage';
import AdminAISkillsPage from './pages/admin/AdminAISkillsPage';
import AdminBlogsPage from './pages/admin/blog/AdminBlogsPage';
import AdminBlogNewPage from './pages/admin/blog/AdminBlogNewPage';
import AdminBlogEditPage from './pages/admin/blog/AdminBlogEditPage';
import AdminBlogPreviewPage from './pages/admin/blog/AdminBlogPreviewPage';
import ContributorsPage from './pages/ContributorsPage';
import ContributorProfilePage from './pages/ContributorProfilePage';

export default function App() {
  return (
    <ConsentProvider>
      <GoogleOneTap />
      <ScrollToTop />
      <RouteLoadingBar />
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/reset-password" element={<AdminResetPasswordPage />} />

        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/lists" element={<AllListsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/categories" element={<AllListsPage />} />
          <Route path="/categories/:id" element={<CategoryPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/daily-discovery" element={<DailyDiscoveryPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:id" element={<CollectionDetailPage />} />
          <Route path="/contributors" element={<ContributorsPage />} />
          <Route path="/contributors/:key" element={<ContributorProfilePage />} />
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/daily" element={<DailyDiscoveryPage />} />
          <Route path="/new" element={<NewResourcesPage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/submit" element={<SubmitResourcePage />} />
          <Route path="/resource/:id" element={<ResourceDetailPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/terms-of-use" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiePolicyPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/changelog" element={<ChangelogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/signin" element={<AccountPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/profile" element={<AccountPage />} />
        </Route>

        <Route element={<BlogSiteLayout />}>
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
        </Route>

        <Route path="/admin/blogs" element={<ProtectedAdminRoute><AdminBlogsPage /></ProtectedAdminRoute>} />
        <Route path="/admin/blogs/new" element={<ProtectedAdminRoute><AdminBlogNewPage /></ProtectedAdminRoute>} />
        <Route path="/admin/blogs/:slug/edit" element={<ProtectedAdminRoute><AdminBlogEditPage /></ProtectedAdminRoute>} />
        <Route path="/admin/blogs/:slug" element={<ProtectedAdminRoute><AdminBlogPreviewPage /></ProtectedAdminRoute>} />

        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<AdminOverviewPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="resources" element={<AdminResourcesPage />} />
          <Route path="resource-detail" element={<AdminResourceDetailPage />} />
          <Route path="submissions" element={<AdminSubmissionsPage />} />
          <Route path="collections" element={<AdminCollectionsPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="notifications" element={<AdminNotificationsPage />} />
          <Route path="audit-log" element={<AdminAuditLogPage />} />
          <Route path="broken-links" element={<AdminSiteHealthPage />} />
          <Route path="search-insights" element={<AdminSearchInsightsPage />} />
          <Route path="geo-monitoring" element={<AdminGeoMonitoringPage />} />
          <Route path="marketing" element={<AdminMarketingPage />} />
          <Route path="profile" element={<AdminProfilePage />} />
          <Route path="error-states" element={<AdminErrorStatePage />} />
          <Route path="*" element={<AdminErrorStatePage />} />
        </Route>
      </Routes>
      <CookieConsentBanner />
      <CookiePreferencesModal />
    </ConsentProvider>
  );
}
