import React, { useEffect } from 'react';
import { subjects } from '../../data/subjects';

const Sidebar = ({ selected = {}, onSelect }) => {
  useEffect(() => {
    const id = 'sidebar-styles';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.innerHTML = `
        .pc-sidebar { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 6px; padding: 0.5rem; max-height: calc(100vh - 120px); overflow: auto; }
        .pc-sidebar ul, .pc-sidebar li { list-style: none; margin: 0; padding: 0; }
        .pc-topic-name { font-weight: 700; padding: 0.5rem 0.5rem 0.35rem; color: #333; }

        /* Concept styling (parent of sub-concepts) */
        .pc-concept { display: flex; align-items: center; justify-content: space-between; padding: 0.45rem 0.6rem; cursor: default; border-radius: 6px; margin-bottom: 0.25rem; }
        .pc-concept-label { font-weight: 700; color: #1f2937; font-size: 0.98rem; }
        .pc-concept:hover { background: rgba(0,0,0,0.03); }

        /* Concept when it is the explicit selection (no sub-concept selected) */
        .pc-concept.active { background: rgba(0,123,255,0.08); color: #0b5ed7; }

        /* When a concept contains the active sub-concept show a subtle marker */
        .pc-concept.has-active-sub { box-shadow: inset 3px 0 0 rgba(0,123,255,0.08); }

        /* Sub-concept (child) should be offset and visually distinct */
        .pc-subconcept { display: block; padding: 0.35rem 0.6rem; margin-left: 1.6rem; border-radius: 6px; color: #374151; font-size: 0.95rem; }
        .pc-subconcept:hover { background: rgba(0,0,0,0.03); }

        /* Active sub-concept is more prominent and gets a left border indicator (no bullet) */
        .pc-subconcept.active { background: rgba(0,123,255,0.06); color: #0b5ed7; font-weight: 600; border-left: 4px solid #0b5ed7; padding-left: 0.5rem; margin-left: 1.2rem; }

        /* Smaller text for examples in sidebar (if used) */
        .pc-subconcept small { color: #6c757d; display: block; margin-top: 0.2rem; }

        /* keyboard focus indicator */
        .pc-subconcept:focus, .pc-concept:focus { outline: 2px solid rgba(0,123,255,0.12); outline-offset: 2px; }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Find the topic object for the currently selected subject/topic
  const subject = subjects.find((s) => s.id === selected.subjectId);
  const topic = subject ? subject.topics.find((t) => t.id === selected.topicId) : null;

  if (!topic) {
    return (
      <div className="pc-sidebar">
        <div className="text-muted">Select a topic from the top navbar to view concepts.</div>
      </div>
    );
  }

  return (
    <div className="pc-sidebar" role="navigation" aria-label="Concepts">
      <div className="pc-topic-name">{topic.name}</div>
      {topic.concepts.map((c) => {
        const conceptHasActiveSub = selected.conceptId === c.id && !!selected.subConceptId;
        const conceptActiveOnly = selected.conceptId === c.id && !selected.subConceptId;
        return (
          <div key={c.id} style={{ marginBottom: '0.4rem' }}>
            <div
              className={`pc-concept ${conceptActiveOnly ? 'active' : ''} ${conceptHasActiveSub ? 'has-active-sub' : ''}`}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => { if (e.key === 'Enter') onSelect({ subjectId: subject.id, topicId: topic.id, conceptId: c.id, subConceptId: c.subConcepts?.[0]?.id || null }); }}
              onClick={() => onSelect({ subjectId: subject.id, topicId: topic.id, conceptId: c.id, subConceptId: c.subConcepts?.[0]?.id || null })}
            >
              <div className="pc-concept-label">{c.name}</div>
            </div>

            <div>
              {c.subConcepts.map((sc) => {
                const isActive = selected.conceptId === c.id && selected.subConceptId === sc.id;
                return (
                  <div
                    key={sc.id}
                    className={`pc-subconcept ${isActive ? 'active' : ''}`}
                    onClick={() => onSelect({ subjectId: subject.id, topicId: topic.id, conceptId: c.id, subConceptId: sc.id })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') onSelect({ subjectId: subject.id, topicId: topic.id, conceptId: c.id, subConceptId: sc.id }); }}
                  >
                    {sc.name}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;
