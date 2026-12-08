import { useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Activity, ArrowRight, Bell, Building2, Check, ChevronRight, CircleHelp, ClipboardList, Clock3, Home, ImagePlus, Menu, Plus, Search, Settings, ShieldCheck, UserRound, X } from 'lucide-react';
import fixyLogo from '../assets/images/fixy-logo-crop.jpg';

const initialReports = [
  { folio: 'FX-2026-008', title: 'Lámpara sin funcionar', place: 'Edificio A · Aula 12', category: 'Electricidad', date: 'Hoy, 9:42 a. m.', status: 'En proceso', color: 'amber' },
  { folio: 'FX-2026-005', title: 'Fuga de agua', place: 'Baños · Edificio B', category: 'Plomería', date: 'Ayer, 1:16 p. m.', status: 'Recibido', color: 'blue' },
  { folio: 'FX-2026-003', title: 'Banca dañada', place: 'Plaza central', category: 'Mobiliario', date: '12 nov 2026', status: 'Resuelto', color: 'green' },
];

const navItems = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/reportes', label: 'Mis reportes', icon: ClipboardList },
  { to: '/perfil', label: 'Mi perfil', icon: UserRound },
];

function Sidebar() {
  return <aside className="sidebar">
    <Link className="brand" to="/" aria-label="Fixy, inicio"><img className="brand-logo" src={fixyLogo} alt="Fixy" /></Link>
    <div className="campus-card"><span className="campus-emblem"><Building2 size={18} /></span><div><b>Campus ITSR</b><small>Portal estudiantil</small></div><ChevronRight size={16} className="campus-chevron" /></div>
    <p className="nav-caption">MENÚ PRINCIPAL</p>
    <nav className="side-nav">{navItems.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}><Icon size={18} /><span>{label}</span>{label === 'Mis reportes' && <span className="nav-count">3</span>}</NavLink>)}</nav>
    <div className="sidebar-spacer" />
    <div className="sidebar-help"><div className="help-icon"><CircleHelp size={18} /></div><b>¿Necesitas ayuda?</b><p>Estamos aquí para ayudarte a cuidar el campus.</p><button className="help-link" onClick={() => window.alert('Contacta al área de mantenimiento del ITSR.')}>Contactar soporte <ArrowRight size={14} /></button></div>
    <button className="account-row"><span className="avatar">E</span><span className="account-copy"><b>Estudiante ITSR</b><small>Cuenta estudiantil</small></span><Settings size={17} className="account-settings" /></button>
  </aside>;
}

function Header({ title, onNew, onMenu }) {
  return <header className="topbar"><button className="mobile-menu icon-button" aria-label="Abrir menú" onClick={onMenu}><Menu size={20} /></button><div className="breadcrumbs"><span>Fixy</span><ChevronRight size={14} /><b>{title}</b></div><div className="topbar-actions"><span className="campus-status"><i /> Campus activo</span><button className="icon-button notification-button" aria-label="Notificaciones" onClick={() => window.alert('Aquí verás las actualizaciones de tus reportes.')}><Bell size={18} /><i /></button><button className="button button-primary header-new" onClick={onNew}><Plus size={17} /> Nuevo reporte</button></div></header>;
}

function Status({ value }) {
  const style = value === 'Resuelto' ? 'green' : value === 'En proceso' ? 'amber' : 'blue';
  return <span className={`status status-${style}`}><i />{value}</span>;
}

function ReportRow({ report }) {
  return <article className="report-row"><div className={`report-symbol ${report.color}`}><Activity size={19} /></div><div className="report-details"><div className="report-name-line"><h3>{report.title}</h3><Status value={report.status} /></div><p>{report.place}<span>·</span>{report.category}</p><small>{report.folio}<span>·</span>{report.date}</small></div><button className="row-arrow icon-button" aria-label={`Ver ${report.title}`}><ChevronRight size={19} /></button></article>;
}

function SectionHeading({ title, subtitle, action }) {
  return <div className="section-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div>;
}

function Dashboard({ reports, onNew }) {
  const active = reports.filter((r) => r.status !== 'Resuelto').length;
  const solved = reports.filter((r) => r.status === 'Resuelto').length;
  return <div className="page-content">
    <section className="welcome-line"><div><p className="eyebrow">LUNES, 7 DE DICIEMBRE DE 2026 <span className="eyebrow-dot">·</span> PORTAL ESTUDIANTIL</p><h1>Hola, estudiante <span className="wave">✳</span></h1><p className="welcome-subtitle">Cada reporte ayuda a que nuestro campus esté mejor.</p></div><div className="welcome-avatar">E</div></section>
    <section className="hero"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-content"><span className="hero-kicker"><span>✳</span> CUIDEMOS NUESTRO CAMPUS</span><h2>¿Algo no funciona<br className="desktop-break"/> como debería?</h2><p>Cuéntanos qué sucede. Dar seguimiento a una falla empieza con un reporte.</p><button className="button hero-button" onClick={onNew}>Crear un reporte <ArrowRight size={17} /></button></div><div className="hero-art" aria-hidden="true"><div className="art-glow"/><div className="art-building"><span className="building-roof"/><span className="building-window window-one"/><span className="building-window window-two"/><span className="building-window window-three"/><span className="building-window window-four"/><span className="building-door"/><span className="building-base"/></div><span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span><span className="art-leaf leaf-one"/><span className="art-leaf leaf-two"/></div></section>
    <section className="stats-grid"><div className="stat-card"><span className="stat-icon stat-amber"><ClipboardList size={18} /></span><span className="stat-label">Reportes enviados</span><b>{String(reports.length).padStart(2, '0')}</b><small><span className="positive">Este ciclo</span> académico</small></div><div className="stat-card"><span className="stat-icon stat-blue"><Clock3 size={18} /></span><span className="stat-label">En seguimiento</span><b>{String(active).padStart(2, '0')}</b><small>El equipo ya está informado</small></div><div className="stat-card"><span className="stat-icon stat-green"><Check size={19} /></span><span className="stat-label">Solucionados</span><b>{String(solved).padStart(2, '0')}</b><small>Gracias por avisarnos</small></div></section>
    <section className="recent-section"><SectionHeading title="Reportes recientes" subtitle="Sigue el avance de tus solicitudes." action={<Link className="text-link" to="/reportes">Ver todos <ArrowRight size={15} /></Link>} /><div className="report-list">{reports.slice(0, 3).map((report) => <ReportRow key={report.folio} report={report} />)}</div></section>
    <section className="notice-bar"><span className="notice-icon"><ShieldCheck size={19} /></span><div><b>¿Es una situación urgente?</b><p>Comunícate directamente con el área de mantenimiento del ITSR.</p></div><ChevronRight size={18} className="notice-chevron" /></section>
  </div>;
}

function ReportsPage({ reports }) {
  const [filter, setFilter] = useState('Todos');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => reports.filter((report) => {
    const matchesFilter = filter === 'Todos' || (filter === 'Abiertos' ? report.status !== 'Resuelto' : report.status === 'Resuelto');
    return matchesFilter && `${report.title} ${report.place} ${report.folio}`.toLowerCase().includes(query.toLowerCase());
  }), [reports, filter, query]);
  return <div className="page-content inner-page"><p className="eyebrow">SEGUIMIENTO</p><h1>Mis reportes</h1><p className="welcome-subtitle">Consulta el estado de las incidencias que has compartido.</p><div className="report-toolbar"><div className="filter-tabs">{['Todos', 'Abiertos', 'Resueltos'].map((tab) => <button key={tab} className={filter === tab ? 'selected' : ''} onClick={() => setFilter(tab)}>{tab}<span>{tab === 'Todos' ? reports.length : tab === 'Abiertos' ? reports.filter((r) => r.status !== 'Resuelto').length : reports.filter((r) => r.status === 'Resuelto').length}</span></button>)}</div><label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar reporte" /></label></div><div className="report-list standalone-list">{filtered.length ? filtered.map((report) => <ReportRow key={report.folio} report={report} />) : <div className="empty-state"><ClipboardList size={27} /><b>No encontramos reportes</b><p>Prueba con otra búsqueda o filtro.</p></div>}</div></div>;
}

function ProfilePage() {
  return <div className="page-content inner-page"><p className="eyebrow">TU CUENTA</p><h1>Mi perfil</h1><p className="welcome-subtitle">Tu información de cuenta institucional.</p><section className="profile-card"><span className="profile-avatar">E</span><h2>Estudiante ITSR</h2><p>Alumno · Instituto Tecnológico Superior de los Ríos</p><div className="profile-divider"/><div className="profile-info"><div><small>Correo institucional</small><b>Se mostrará al iniciar sesión</b></div><div><small>Matrícula</small><b>Se mostrará al iniciar sesión</b></div></div><div className="profile-note">Tu perfil se conectará con tu cuenta institucional cuando habilitemos el inicio de sesión.</div></section></div>;
}

function NewReportModal({ onClose, onSubmit }) {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = data.get('title')?.toString().trim();
    const place = data.get('place')?.toString().trim();
    const description = data.get('description')?.toString().trim();
    if (!title || !place || !description) { setError('Completa los campos obligatorios para continuar.'); return; }
    onSubmit({ title, place, description, category: data.get('category')?.toString() || 'General', image });
  }
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="report-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><p className="eyebrow">NUEVA SOLICITUD</p><h2 id="modal-title">Crear un reporte</h2></div><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={20} /></button></div><p className="modal-intro">Describe la falla y dinos dónde la encontraste.</p><form onSubmit={submit}><label className="field-label">¿Qué problema encontraste?<input name="title" placeholder="Ej. Lámpara sin funcionar" maxLength="100" /></label><div className="form-two"><label className="field-label">Categoría<select name="category"><option>Electricidad</option><option>Plomería</option><option>Limpieza</option><option>Mobiliario</option><option>Internet</option><option>Otra</option></select></label><label className="field-label">Ubicación<input name="place" placeholder="Edificio, área o aula" maxLength="120" /></label></div><label className="field-label">Cuéntanos más<textarea name="description" placeholder="Agrega detalles que ayuden a localizar y resolver la falla…" rows="4" maxLength="1000" /></label><label className="upload-field"><input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setImage(URL.createObjectURL(file)); setFileName(file.name); } }} /><span className="upload-icon"><ImagePlus size={19} /></span><span><b>{fileName || 'Añadir una foto'}</b><small>{fileName ? 'Toca para cambiar la imagen' : 'Opcional · JPG, PNG o HEIC'}</small></span><Plus size={18} className="upload-plus" /></label>{image && <img className="image-preview" src={image} alt="Vista previa del reporte" />}{error && <p className="form-error" role="alert">{error}</p>}<div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button type="submit" className="button button-primary">Enviar reporte <ArrowRight size={16} /></button></div></form></section></div>;
}

export default function App() {
  const [reports, setReports] = useState(initialReports);
  const [showModal, setShowModal] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();
  const title = location.pathname === '/reportes' ? 'Mis reportes' : location.pathname === '/perfil' ? 'Mi perfil' : 'Inicio';
  function addReport(report) {
    setReports((current) => [{ ...report, folio: `FX-2026-${String(current.length + 9).padStart(3, '0')}`, date: 'Ahora', status: 'Recibido', color: 'blue' }, ...current]);
    setShowModal(false);
    window.alert('Tu reporte se agregó a esta vista previa. La conexión con Supabase se configura en el siguiente paso.');
  }
  return <div className="app-shell"><div className={`sidebar-wrap${mobileNavOpen ? ' open' : ''}`}><Sidebar onNew={() => setShowModal(true)} /><button className="mobile-nav-close" aria-label="Cerrar menú" onClick={() => setMobileNavOpen(false)}><X size={19} /></button></div>{mobileNavOpen && <button className="mobile-scrim" aria-label="Cerrar menú" onClick={() => setMobileNavOpen(false)} />}<main className="main-area"><Header title={title} onNew={() => setShowModal(true)} onMenu={() => setMobileNavOpen(true)} /><Routes><Route path="/" element={<Dashboard reports={reports} onNew={() => setShowModal(true)} />} /><Route path="/reportes" element={<ReportsPage reports={reports} />} /><Route path="/perfil" element={<ProfilePage />} /><Route path="*" element={<Dashboard reports={reports} onNew={() => setShowModal(true)} />} /></Routes><footer className="footer">FIXY <span>·</span> CUIDEMOS NUESTRO CAMPUS</footer></main><nav className="mobile-tabbar" aria-label="Navegación principal">{navItems.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}><Icon size={19} /><span>{label}</span></NavLink>)}</nav>{showModal && <NewReportModal onClose={() => setShowModal(false)} onSubmit={addReport} />}</div>;
}
