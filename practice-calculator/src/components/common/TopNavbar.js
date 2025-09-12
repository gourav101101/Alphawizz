import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { subjects } from '../../data/subjects';

const TopNavbar = ({ onTopicSelect }) => {
  const [openSubject, setOpenSubject] = useState(null);
  const [dropdownPos, setDropdownPos] = useState(null); // { top, left, minWidth }
  const closeTimer = useRef(null);
  const subjectRefs = useRef({});
  const firstTopicRef = useRef(null);

  useEffect(() => {
    const id = 'top-navbar-styles';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.innerHTML = `
        /* ensure navbar and descendants don't clip dropdowns */
        .top-navbar-wrapper { position: fixed; top: 0; left: 0; right: 0; z-index: 1050; overflow: visible; }
        .top-navbar { background: linear-gradient(180deg, #ffffff, #fbfbfb); border-bottom: 1px solid rgba(0,0,0,0.06); box-shadow: 0 6px 18px rgba(12,12,12,0.06); height: 64px; display: flex; align-items: center; overflow: visible; }

        /* container */
        .top-navbar .inner { display: flex; align-items: center; width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 1rem; gap: 12px; }

        /* logo */
        .top-navbar .logo { font-weight: 800; color: #0f172a; font-size: 1.02rem; padding: 8px 12px; border-radius: 8px; background: linear-gradient(90deg, rgba(99,102,241,0.06), rgba(16,185,129,0.03)); }
        .top-navbar .logo svg { width: 28px; height: 28px; display: block; }

        /* subjects */
        .top-navbar .subjects { display: flex; gap: 0.875rem; align-items: center; overflow-x: auto; overflow-y: visible; padding: 0.35rem 0; }
        .top-navbar .subject-item { position: relative; overflow: visible; }
        .top-navbar .subject-name { font-weight: 700; color: #0f172a; user-select: none; padding: 0.6rem 0.9rem; border-radius: 10px; font-size: 0.98rem; line-height: 1; cursor: pointer; transition: background 120ms ease, transform 100ms ease; }
        .top-navbar .subject-name:hover, .top-navbar .subject-name:focus { background: rgba(2,6,23,0.04); outline: none; transform: translateY(-1px); }
        .top-navbar .subject-name[aria-expanded="true"] { background: rgba(99,102,241,0.08); }

        /* caret */
        .top-navbar .subject-name::after { content: "\\25BE"; display: inline-block; margin-left: 8px; font-size: 0.68em; vertical-align: middle; color: rgba(0,0,0,0.45); }

        /* topics dropdown (kept for non-portal fallback) */
        .top-navbar .topics { display: none; position: absolute; top: calc(100% + 8px); left: 50%; transform: translateX(-50%); background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 10px; padding: 0.25rem 0; min-width: 220px; box-shadow: 0 12px 30px rgba(2,6,23,0.08); transition: opacity 120ms ease, transform 120ms ease; opacity: 0; pointer-events: none; z-index: 2000; }
        .top-navbar .subject-item.open .topics, .top-navbar .subject-item:hover .topics { display: block; opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0); }

        .top-navbar .topic-item { padding: 0.5rem 0.9rem; white-space: nowrap; font-size: 0.98rem; color: #0f172a; }
        .top-navbar .topic-item + .topic-item { border-top: 1px solid rgba(0,0,0,0.04); }
        .top-navbar .topic-item:hover { background: rgba(0,0,0,0.04); }
        .top-navbar .topic-link { color: inherit; text-decoration: none; display: block; width: 100%; }
        .top-navbar .topic-link:focus { outline: 2px solid rgba(99,102,241,0.25); border-radius: 6px; }

        /* portal dropdown (rendered at body root) */
        .portal-topics { position: fixed; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 10px; padding: 0.25rem 0; box-shadow: 0 12px 30px rgba(2,6,23,0.08); transition: opacity 120ms ease, transform 120ms ease; z-index: 3000; min-width: 220px; }
        .portal-topics .topic-item { padding: 0.5rem 0.9rem; white-space: nowrap; font-size: 0.98rem; color: #0f172a; }
        .portal-topics .topic-item + .topic-item { border-top: 1px solid rgba(0,0,0,0.04); }
        .portal-topics .topic-item:hover { background: rgba(0,0,0,0.04); }
        .portal-topics .topic-link { color: inherit; text-decoration: none; display: block; width: 100%; }

         @media (max-width: 992px) {
           .top-navbar { height: 60px; }
           .top-navbar .inner { padding: 0 0.75rem; }
           .top-navbar .subjects { gap: 0.7rem; }
           .top-navbar .topics { min-width: 200px; }
         }
         @media (max-width: 768px) {
           .top-navbar { height: 56px; }
           .top-navbar .subjects { justify-content: flex-start; padding-left: 0.5rem; gap: 0.6rem; }
           .top-navbar .topics { left: 0; transform: none; min-width: 160px; }
           .top-navbar .subject-name { padding: 0.45rem 0.7rem; font-size: 0.92rem; }
           .portal-topics { min-width: 160px; }
         }

         .app-with-topnav { padding-top: 86px; }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = (delay = 160) => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenSubject(null), delay);
  };

  const handleTopicClick = (subjectId, topicId, ev) => {
    ev && ev.preventDefault();
    setOpenSubject(null);
    // topic-selector removed: just close subject dropdown and forward selection
    if (typeof onTopicSelect === 'function') onTopicSelect({ subjectId, topicId });
  };

  const toggleSubject = (id) => {
    setOpenSubject((prev) => (prev === id ? null : id));
  };

   const handleSubjectKeyDown = (e, id) => {
     if (e.key === 'Enter' || e.key === ' ') {
       e.preventDefault();
       toggleSubject(id);
       // focus first topic when opening
       setTimeout(() => {
         if (openSubject !== id && firstTopicRef.current) {
           firstTopicRef.current.focus();
         }
       }, 0);
     } else if (e.key === 'Escape') {
       setOpenSubject(null);
     }
   };

   const handleSubjectBlur = (e, id) => {
     const related = e.relatedTarget;
     if (!related || !e.currentTarget.contains(related)) {
       if (openSubject === id) setOpenSubject(null);
     }
   };

   // compute portal position when openSubject changes or on resize/scroll
   useEffect(() => {
     const compute = () => {
       if (!openSubject) return setDropdownPos(null);
       const el = subjectRefs.current[openSubject];
       if (!el) return setDropdownPos(null);
       const rect = el.getBoundingClientRect();
       const top = rect.bottom + 8; // 8px gap
       const left = rect.left + rect.width / 2;
       const minWidth = Math.max(160, rect.width * 1.1);
       setDropdownPos({ top, left, minWidth });
     };
     compute();
     window.addEventListener('resize', compute);
     window.addEventListener('scroll', compute, true);
     return () => {
       window.removeEventListener('resize', compute);
       window.removeEventListener('scroll', compute, true);
     };
   }, [openSubject]);

   // When opening by mouse enter, focus isn't necessary; keep behaviour similar to before

   return (
     <div className="top-navbar-wrapper" role="navigation" aria-label="Subjects">
       <div className="top-navbar">
         <div className="inner">

           <div className="subjects" role="menubar">
             {subjects.map((s) => {
               const isOpen = openSubject === s.id;
               return (
                 <div
                   className={`subject-item ${isOpen ? 'open' : ''}`}
                   key={s.id}
                   onBlur={(e) => handleSubjectBlur(e, s.id)}
                   onMouseEnter={() => {
                     clearCloseTimer();
                     setOpenSubject(s.id);
                   }}
                   onMouseLeave={() => scheduleClose(160)}
                 >
                   <div
                     className="subject-name"
                     role="menuitem"
                     tabIndex={0}
                     aria-haspopup="true"
                     aria-expanded={isOpen}
                     onClick={() => toggleSubject(s.id)}
                     onKeyDown={(e) => handleSubjectKeyDown(e, s.id)}
                     ref={(el) => { if (el) subjectRefs.current[s.id] = el; }}
                   >
                     {s.name}
                   </div>

                   {/* keep an invisible topics block in original location as fallback for CSS-based interaction */}
                   <div className="topics" role="menu" aria-label={`${s.name} topics`} style={{ display: 'none' }}>
                     {s.topics.map((t) => (
                       <div className="topic-item" key={t.id} role="none">
                         <a
                           href={`#${s.id}/${t.id}`}
                           className="topic-link"
                           role="menuitem"
                           onClick={(e) => handleTopicClick(s.id, t.id, e)}
                         >
                           {t.name}
                         </a>
                       </div>
                     ))}
                   </div>
                 </div>
               );
             })}
           </div>
         </div>
       </div>


       {/* Portal-rendered dropdown so it is not clipped by overflow on the horizontal-scrolling container */}
        {openSubject && dropdownPos && createPortal(
          <div
            className="portal-topics"
            role="menu"
            aria-label={`${subjects.find(s => s.id === openSubject)?.name || ''} topics`}
            onMouseEnter={() => clearCloseTimer()}
            onMouseLeave={() => scheduleClose(160)}
            style={{
              top: dropdownPos.top,
              left: dropdownPos.left,
              transform: 'translateX(-50%)',
              minWidth: dropdownPos.minWidth,
            }}
          >
            {subjects.find((s) => s.id === openSubject).topics.map((t, idx) => (
              <div className="topic-item" key={t.id} role="none">
                <a
                  href={`#${openSubject}/${t.id}`}
                  className="topic-link"
                  role="menuitem"
                  onClick={(e) => handleTopicClick(openSubject, t.id, e)}
                  ref={idx === 0 ? firstTopicRef : null}
                >
                  {t.name}
                </a>
              </div>
            ))}
          </div>,
          document.body
        )}
     </div>
   );
};

export default TopNavbar;
