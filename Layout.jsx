import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BriefcaseBusiness, LayoutDashboard, FileText, UserRound, PlusCircle, Users, LogOut, GraduationCap } from 'lucide-react';
export default function Layout() {
 const {user,logout}=useAuth(), nav=useNavigate();
 const links = user?.role==='student'
 ? [['/', 'Overview', LayoutDashboard],['/drives','Placement drives',BriefcaseBusiness],['/applications','My applications',FileText],['/profile','My profile',UserRound]]
 : user?.role==='officer'
 ? [['/', 'Overview',LayoutDashboard],['/drives','Manage drives',BriefcaseBusiness],['/drives/new','Post a drive',PlusCircle],['/analytics','Analytics',FileText]]
 : [['/', 'Overview',LayoutDashboard],['/drives','Placement drives',BriefcaseBusiness],['/admin/users','Users',Users],['/analytics','Analytics',FileText]];
 return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-mark"><GraduationCap size={21}/></span><span>placemate<span className="brand-dot">.</span></span></div><div className="workspace-label">WORKSPACE</div><nav>{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="user-mini"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div><b>{user?.name}</b><small>{user?.role}</small></div></div><button className="logout" onClick={async()=>{await logout();nav('/login')}}><LogOut size={17}/> Sign out</button></div></aside><main className="main-area"><header className="topbar"><div className="mobile-brand">placemate<span className="brand-dot">.</span></div><div className="topbar-right"><span className="status-dot"></span><span>Campus placement portal</span><div className="avatar small">{user?.name?.[0]?.toUpperCase()}</div></div></header><div className="page-wrap"><Outlet/></div></main></div>;
}
