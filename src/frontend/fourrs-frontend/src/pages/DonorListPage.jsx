import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { analyticsService } from '../services/analyticsService';
import { sessionService } from '../services/sessionService';
import '../styles/DonorList.css';

function maskEmail(email) {
  if (!email || !email.includes("@")) return "****";
  const [name, domain] = email.split("@");
  if (name.length <= 2) return "**@" + domain;
  return name.slice(0, 2) + "****@" + domain;
}

const DonorListPage = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [groupBy, setGroupBy] = useState('email'); // 'date' or 'email'
  const [sort, setSort] = useState('amount_desc');
  const [search, setSearch] = useState('');

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const navigate = useNavigate();
  const pageSize = 30;

  // Date filters (default to last 365 days)
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 365);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });

  useEffect(() => {
    const verifySession = async () => {
      const sessionId = sessionStorage.getItem('sessionId');
      if (!sessionId) {
        navigate('/donate');
        return;
      }
      try {
        const response = await sessionService.validateSession(sessionId);
        if (!response.success || !response.data) {
          navigate('/donate');
        } else {
          loadData();
        }
      } catch (err) {
        navigate('/donate');
      }
    };
    verifySession();
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0); // Reset page on search change
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    loadData();
  }, [page, startDate, endDate, groupBy, sort, debouncedSearch]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const fromIso = new Date(startDate).toISOString();
      // Ensure 'to' includes the entire day selected by endDate
      const toIso = new Date(endDate + 'T23:59:59').toISOString();

      const response = await analyticsService.getDonorList(
        page,
        pageSize,
        fromIso,
        toIso,
        groupBy,
        debouncedSearch,
        sort
      );

      if (response.data.success) {
        const pageData = response.data.data;
        setDonors(pageData.content);
        setTotalPages(pageData.totalPages);
        setTotalElements(pageData.totalElements);
      }
    } catch (err) {
      console.error("Failed to load donors:", err);
      setError("Failed to load donor list.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrev = () => {
    if (page > 0) setPage(p => p - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(p => p + 1);
  };

  return (
    <div className="donor-list-container">
      <Link to="/analytics" className="back-link">← Back to Analytics</Link>

      <div className="page-content">
        {/* Left Sidebar Filters */}
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Group By</label>
            <select
              value={groupBy}
              onChange={(e) => {
                const newGroupBy = e.target.value;
                setGroupBy(newGroupBy);
                if (newGroupBy === 'email') {
                  setSort('amount_desc');
                } else {
                  setSort('date_desc');
                }
                setPage(0);
              }}
            >
              <option value="email">Email (Donors)</option>
              <option value="date">Date (Donations)</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(0); }}
            >
              {groupBy === 'email' ? (
                <>
                  <option value="amount_desc">Highest</option>
                  <option value="amount_asc">Lowest</option>
                </>
              ) : (
                <>
                  <option value="date_desc">Newest</option>
                  <option value="date_asc">Oldest</option>
                </>
              )}
            </select>
          </div>

          <div className="filter-group">
            <label>From Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => { setStartDate(e.target.value); setPage(0); }}
            />
          </div>

          <div className="filter-group">
            <label>To Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => { setEndDate(e.target.value); setPage(0); }}
            />
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="main-area">
          <div className="table-header-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="pagination-info">
              {totalElements} results found
            </div>
          </div>

          <div className="donor-table-card">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>Loading...</div>
            ) : error ? (
              <div className="error-message" style={{ margin: '1rem' }}>{error}</div>
            ) : (
              <>
                <div className="table-container">
                  <table width="100%" cellPadding="12">
                    <thead>
                      <tr>
                        {groupBy === 'email' && <th style={{ textAlign: 'left', width: '60px' }}>Rank</th>}
                        <th style={{ textAlign: 'left' }}>Name</th>
                        <th style={{ textAlign: 'left' }}>Email</th>
                        {groupBy === 'email' ? (
                          <th style={{ textAlign: 'left' }}>Total Amount</th>
                        ) : (
                          <th style={{ textAlign: 'left' }}>Amount</th>
                        )}
                        <th style={{ textAlign: 'left' }}>{groupBy === 'email' ? 'Last Donation' : 'Date'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donors.map((row, idx) => (
                        <tr key={idx}>
                          {groupBy === 'email' && (
                            <td style={{ fontWeight: 'bold', color: '#666' }}>
                              {(page * pageSize) + idx + 1}
                            </td>
                          )}
                          <td>{row.username}</td>
                          <td>{maskEmail(row.email)}</td>
                          {groupBy === 'email' ? (
                            <td>₹4 x {row.donationCount}</td>
                          ) : (
                            <td>₹4</td>
                          )}
                          <td>{new Date(row.lastDonationAt).toLocaleString()}</td>
                        </tr>
                      ))}
                      {donors.length === 0 && (
                        <tr>
                          <td colSpan={groupBy === 'email' ? 5 : 4} style={{ textAlign: 'center', color: '#666', padding: '3rem' }}>
                            No records found matching your criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="pagination-controls">
                  <div className="pagination-info">
                    Page {page + 1} of {totalPages || 1}
                  </div>
                  <div className="pagination-buttons">
                    <button
                      className="btn-page"
                      onClick={handlePrev}
                      disabled={page === 0}
                    >
                      Previous
                    </button>
                    <button
                      className="btn-page"
                      onClick={handleNext}
                      disabled={page >= totalPages - 1}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorListPage;
