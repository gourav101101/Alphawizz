import React, { useState, useMemo, useEffect } from "react";
import TopNavbar from "./components/common/TopNavbar";
import Sidebar from "./components/common/Sidebar";
import QuizRunner from "./components/quizz/QuizRunner";
import { subjects } from "./data/subjects";

function App() {
  // default to first subject/topic/concept/subConcept
  const defaultSelection = useMemo(() => {
    const s = subjects[0];
    const t = s && s.topics && s.topics[0];
    const c = t && t.concepts && t.concepts[0];
    const sc = c && c.subConcepts && c.subConcepts[0];
    return {
      subjectId: s?.id || null,
      topicId: t?.id || null,
      conceptId: c?.id || null,
      subConceptId: sc?.id || null,
    };
  }, []);

  const [selected, setSelected] = useState(defaultSelection);

  // Parse hash like #subject/topic/concept/subConcept
  useEffect(() => {
    const parseHash = () => {
      const h = window.location.hash.replace(/^#/, "");
      if (!h) return;
      const parts = h.split('/');
      const [subjectId, topicId, conceptId, subConceptId] = parts;
      if (!subjectId || !topicId) return;
      setSelected((prev) => ({
        subjectId: subjectId || prev.subjectId,
        topicId: topicId || prev.topicId,
        conceptId: conceptId || prev.conceptId,
        subConceptId: subConceptId || prev.subConceptId,
      }));
    };
    // initialize from hash
    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  // update URL hash when selection changes (so deep-linking works)
  useEffect(() => {
    const { subjectId, topicId, conceptId, subConceptId } = selected || {};
    if (!subjectId || !topicId) return;
    const newHash = [subjectId, topicId, conceptId, subConceptId].filter(Boolean).join('/');
    if (window.location.hash.replace(/^#/, '') !== newHash) {
      window.history.replaceState(null, '', `#${newHash}`);
    }
  }, [selected]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);


  const onSelect = (sel) => {
    setSelected(sel);
    // hash will be updated by effect above
  };

  // Handle topic clicks from the top navbar: select topic and first concept/subConcept
  const handleTopicSelect = ({ subjectId, topicId }) => {
    const subj = subjects.find((s) => s.id === subjectId);
    if (!subj) return;
    const top = subj.topics.find((t) => t.id === topicId);
    if (!top) return;
    const firstConcept = top.concepts && top.concepts[0];
    const firstSub = firstConcept && firstConcept.subConcepts && firstConcept.subConcepts[0];
    setSelected({
      subjectId: subj.id,
      topicId: top.id,
      conceptId: firstConcept?.id || null,
      subConceptId: firstSub?.id || null,
    });
  };

  const currentConcept = useMemo(() => {
    const s = subjects.find((x) => x.id === selected.subjectId);
    if (!s) return null;
    const t = s.topics.find((x) => x.id === selected.topicId);
    if (!t) return null;
    const c = t.concepts.find((x) => x.id === selected.conceptId);
    if (!c) return { subject: s, topic: t, concept: null, subConcept: null };
    const sc = c.subConcepts.find((x) => x.id === selected.subConceptId) || null;
    return { subject: s, topic: t, concept: c, subConcept: sc };
  }, [selected]);

  const questionsForConcept = useMemo(() => {
    if (!currentConcept || !currentConcept.subConcept) return [];
    return currentConcept.subConcept.questions || [];
  }, [currentConcept]);

  return (
    <div className="bg-light min-vh-100 app-with-topnav">
      <TopNavbar onTopicSelect={handleTopicSelect} />
      <div className="container" style={{ maxWidth: "1100px" }}>
        <div className="row mt-4">
          <div className="col-md-4">
            <Sidebar selected={selected} onSelect={onSelect} />
          </div>
          <div className="col-md-8">
            <h4 className="mt-4">Practice Quiz</h4>
            <div className="mt-3">
              {/* Single QuizRunner instance — shows only selected subConcept's questions */}
              <QuizRunner
                questions={questionsForConcept}
                title={`${currentConcept?.topic?.name || ''} — ${currentConcept?.subConcept?.name || currentConcept?.concept?.name || ''}`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
