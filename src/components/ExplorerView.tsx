import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { QUESTION_BANK } from '../data/questionBank';
import { INDIAN_REGIONS } from '../data/regions';
import type { SubjectKey } from '../types/quiz';

export function ExplorerView() {
  const [searchText, setSearchText] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | number>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | SubjectKey>('ALL');
  const [stateFilter, setStateFilter] = useState<string>('ALL_REGIONS');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return QUESTION_BANK.filter((q) => {
      if (classFilter !== 'ALL') {
        if (classFilter < q.minClass || classFilter > q.maxClass) return false;
      }
      if (subjectFilter !== 'ALL' && q.subject !== subjectFilter) return false;
      if (stateFilter === 'STATE_ONLY' && q.state === 'ALL') return false;
      if (
        stateFilter !== 'ALL_REGIONS' &&
        stateFilter !== 'STATE_ONLY' &&
        q.state !== stateFilter
      ) {
        return false;
      }
      if (query) {
        const matchesText =
          q.question.toLowerCase().includes(query) ||
          q.topicTag.toLowerCase().includes(query) ||
          q.state.toLowerCase().includes(query) ||
          q.explanation.toLowerCase().includes(query);
        if (!matchesText) return false;
      }
      return true;
    });
  }, [classFilter, searchText, stateFilter, subjectFilter]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const statesWithCurated = useMemo(() => {
    const names = new Set(QUESTION_BANK.map((q) => q.state).filter((s) => s !== 'ALL'));
    return INDIAN_REGIONS.filter((r) => names.has(r.value));
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Curated Question Bank
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Browse NCERT and regional SCERT practice questions across Classes 1 to 9 before starting a round.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500">
            Showing {filteredQuestions.length} of {QUESTION_BANK.length} questions
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search topic or keyword..."
              aria-label="Search questions"
              className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2B6B]"
            />
          </div>

          <select
            aria-label="Filter by class"
            value={classFilter}
            onChange={(e) =>
              setClassFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
            }
            className="h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2B6B]"
          >
            <option value="ALL">All Classes (1–9)</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
              <option key={c} value={c}>
                Class {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as 'ALL' | SubjectKey)}
            className="h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2B6B]"
          >
            <option value="ALL">All Subjects</option>
            <option value="Math">Mathematics</option>
            <option value="Science">Science / EVS</option>
            <option value="Social">Social Studies &amp; GK</option>
          </select>

          <select
            aria-label="Filter by state"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="h-10 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2B6B]"
          >
            <option value="ALL_REGIONS">All India + Regional</option>
            <option value="ALL">All India (NCERT) Only</option>
            <option value="STATE_ONLY">State-Specific Only</option>
            {statesWithCurated.map((st) => (
              <option key={st.value} value={st.value}>
                {st.label}
              </option>
            ))}
          </select>
        </div>

        {/* Questions List */}
        {filteredQuestions.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No curated questions match these filters. Try clearing your search or selecting another class.
          </div>
        ) : (
          <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
            {filteredQuestions.map((q) => {
              const isOpen = !!expandedIds[q.id];
              return (
                <div key={q.id} className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 mb-1">
                        <span>
                          Class {q.minClass}–{q.maxClass}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>
                          {q.subject === 'Science'
                            ? 'Science / EVS'
                            : q.subject === 'Social'
                            ? 'Social Studies & GK'
                            : 'Mathematics'}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{q.state === 'ALL' ? 'All India NCERT' : q.state}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-slate-700 font-medium">{q.topicTag}</span>
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-slate-900">
                        {q.question}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isOpen ? 'Hide Answer' : 'View Answer'}
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-3 p-4 rounded-xl bg-[#FAF9F6] border border-slate-200 text-sm space-y-2">
                      <div className="text-slate-900">
                        <span className="font-semibold text-[#138808]">Correct Answer:</span>{' '}
                        {q.options[q.answer]}
                      </div>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
