import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthGuard from '@/components/AuthGuard'
import AdminLayout from '@/layouts/AdminLayout'
import VolunteerLayout from '@/layouts/VolunteerLayout'
import UserLayout from '@/layouts/UserLayout'

import Login from '@/pages/login'
import Register from '@/pages/register'

// Admin pages
import AdminDashboard from '@/pages/admin/Dashboard'
import UserManage from '@/pages/admin/UserManage'
import NoticeManage from '@/pages/admin/NoticeManage'
import AdminCommunity from '@/pages/admin/Community'
import SensitiveWords from '@/pages/admin/SensitiveWords'
import ModuleManage from '@/pages/admin/ModuleManage'
import MessageReply from '@/pages/admin/MessageReply'
import AdminNews from '@/pages/admin/News'
import MessageBoard from '@/pages/admin/MessageBoard'
import BannerManage from '@/pages/admin/BannerManage'
import AlarmHandle from '@/pages/admin/AlarmHandle'
import HelpService from '@/pages/admin/HelpService'
import PointsGoods from '@/pages/admin/PointsGoods'
import VolunteerExchange from '@/pages/admin/VolunteerExchange'
import AdminHealthRecord from '@/pages/admin/HealthRecord'
import FitnessCourse from '@/pages/admin/FitnessCourse'

// Volunteer pages
import VolunteerProfile from '@/pages/volunteer/Profile'
import ChangePassword from '@/pages/volunteer/ChangePassword'
import PointsExchange from '@/pages/volunteer/PointsExchange'
import ExchangeRecord from '@/pages/volunteer/ExchangeRecord'
import MyOrders from '@/pages/volunteer/MyOrders'
import ServiceBoard from '@/pages/volunteer/ServiceBoard'

// User pages
import UserHome from '@/pages/user/Home'
import UserProfile from '@/pages/user/Profile'
import UserCommunity from '@/pages/user/Community'
import MyPosts from '@/pages/user/MyPosts'
import PublishPost from '@/pages/user/PublishPost'
import UserHealthRecord from '@/pages/user/HealthRecord'
import HealthCourse from '@/pages/user/HealthCourse'
import UserAlarm from '@/pages/user/Alarm'
import PublishService from '@/pages/user/PublishService'
import UserMessageReply from '@/pages/user/MessageReply'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    path: '/admin',
    element: <AuthGuard allowedRoles={['admin']}><AdminLayout /></AuthGuard>,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'users', element: <UserManage /> },
      { path: 'notices', element: <NoticeManage /> },
      { path: 'community', element: <AdminCommunity /> },
      { path: 'sensitive-words', element: <SensitiveWords /> },
      { path: 'modules', element: <ModuleManage /> },
      { path: 'message-reply', element: <MessageReply /> },
      { path: 'news', element: <AdminNews /> },
      { path: 'message-board', element: <MessageBoard /> },
      { path: 'banners', element: <BannerManage /> },
      { path: 'alarms', element: <AlarmHandle /> },
      { path: 'help-service', element: <HelpService /> },
      { path: 'points-goods', element: <PointsGoods /> },
      { path: 'volunteer-exchange', element: <VolunteerExchange /> },
      { path: 'health-record', element: <AdminHealthRecord /> },
      { path: 'fitness-course', element: <FitnessCourse /> },
    ],
  },
  {
    path: '/volunteer',
    element: <AuthGuard allowedRoles={['volunteer']}><VolunteerLayout /></AuthGuard>,
    children: [
      { index: true, element: <Navigate to="/volunteer/service-board" replace /> },
      { path: 'profile', element: <VolunteerProfile /> },
      { path: 'change-password', element: <ChangePassword /> },
      { path: 'points-exchange', element: <PointsExchange /> },
      { path: 'exchange-record', element: <ExchangeRecord /> },
      { path: 'my-orders', element: <MyOrders /> },
      { path: 'service-board', element: <ServiceBoard /> },
    ],
  },
  {
    path: '/user',
    element: <AuthGuard allowedRoles={['user']}><UserLayout /></AuthGuard>,
    children: [
      { index: true, element: <Navigate to="/user/home" replace /> },
      { path: 'home', element: <UserHome /> },
      { path: 'profile', element: <UserProfile /> },
      { path: 'community', element: <UserCommunity /> },
      { path: 'my-posts', element: <MyPosts /> },
      { path: 'publish-post', element: <PublishPost /> },
      { path: 'health-record', element: <UserHealthRecord /> },
      { path: 'health-course', element: <HealthCourse /> },
      { path: 'alarm', element: <UserAlarm /> },
      { path: 'services', element: <PublishService /> },
      { path: 'message-reply', element: <UserMessageReply /> },
    ],
  },
])

export default router
