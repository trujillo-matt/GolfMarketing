import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { MRR_TREND, ENGAGEMENT_DATA } from '../data/mockData'
import { fetchAccounts, createAccount, updateAccount } from '../lib/api/accounts'
import { createNote, deleteNote, createActivityEntry } from '../lib/api/notes'
import { fetchLeads, createLead, updateLead, deleteLead } from '../lib/api/leads'
import { fetchDeliverables, createDeliverable, updateDeliverable, deleteDeliverable } from '../lib/api/deliverables'
import { fetchBillingRecords, updateBillingRecord } from '../lib/api/billing'

const AppContext = createContext(null)

const initialState = {
  accounts:       [],
  leads:          [],
  deliverables:   [],
  billingRecords: [],
  mrrTrend:       MRR_TREND,
  engagementData: ENGAGEMENT_DATA,
  loading: { accounts: false, leads: false, deliverables: false, billingRecords: false },
  errors:  { accounts: null,  leads: null,  deliverables: null,  billingRecords: null  },
  saving:    false,
  saveError: null,
}

function reducer(state, action) {
  switch (action.type) {
    // ── Loading ──────────────────────────────────────────────────────────────
    case 'LOAD_ACCOUNTS_START':
      return { ...state, loading: { ...state.loading, accounts: true }, errors: { ...state.errors, accounts: null } }
    case 'LOAD_ACCOUNTS_SUCCESS':
      return { ...state, accounts: action.payload, loading: { ...state.loading, accounts: false } }
    case 'LOAD_ACCOUNTS_ERROR':
      return { ...state, loading: { ...state.loading, accounts: false }, errors: { ...state.errors, accounts: action.payload } }

    case 'LOAD_LEADS_START':
      return { ...state, loading: { ...state.loading, leads: true }, errors: { ...state.errors, leads: null } }
    case 'LOAD_LEADS_SUCCESS':
      return { ...state, leads: action.payload, loading: { ...state.loading, leads: false } }
    case 'LOAD_LEADS_ERROR':
      return { ...state, loading: { ...state.loading, leads: false }, errors: { ...state.errors, leads: action.payload } }

    case 'LOAD_DELIVERABLES_START':
      return { ...state, loading: { ...state.loading, deliverables: true }, errors: { ...state.errors, deliverables: null } }
    case 'LOAD_DELIVERABLES_SUCCESS':
      return { ...state, deliverables: action.payload, loading: { ...state.loading, deliverables: false } }
    case 'LOAD_DELIVERABLES_ERROR':
      return { ...state, loading: { ...state.loading, deliverables: false }, errors: { ...state.errors, deliverables: action.payload } }

    case 'LOAD_BILLING_START':
      return { ...state, loading: { ...state.loading, billingRecords: true }, errors: { ...state.errors, billingRecords: null } }
    case 'LOAD_BILLING_SUCCESS':
      return { ...state, billingRecords: action.payload, loading: { ...state.loading, billingRecords: false } }
    case 'LOAD_BILLING_ERROR':
      return { ...state, loading: { ...state.loading, billingRecords: false }, errors: { ...state.errors, billingRecords: action.payload } }

    // ── Save state ───────────────────────────────────────────────────────────
    case 'SAVE_START':
      return { ...state, saving: true, saveError: null }
    case 'SAVE_SUCCESS':
      return { ...state, saving: false }
    case 'SAVE_ERROR':
      return { ...state, saving: false, saveError: action.payload }
    case 'CLEAR_SAVE_ERROR':
      return { ...state, saveError: null }

    // ── Accounts ─────────────────────────────────────────────────────────────
    case 'ADD_ACCOUNT':
      return { ...state, accounts: [...state.accounts, action.payload] }
    case 'UPDATE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.map(a => a.id === action.payload.id ? action.payload : a),
      }

    case 'ADD_ACCOUNT_NOTE': {
      const { accountId, note, activityEntry } = action.payload
      return {
        ...state,
        accounts: state.accounts.map(a => {
          if (a.id !== accountId) return a
          return {
            ...a,
            notes: [note, ...a.notes],
            activityLog: activityEntry ? [activityEntry, ...a.activityLog] : a.activityLog,
          }
        }),
      }
    }
    case 'DELETE_ACCOUNT_NOTE': {
      const { accountId, noteId } = action.payload
      return {
        ...state,
        accounts: state.accounts.map(a => {
          if (a.id !== accountId) return a
          return { ...a, notes: a.notes.filter(n => n.id !== noteId) }
        }),
      }
    }

    // ── Leads ────────────────────────────────────────────────────────────────
    case 'ADD_LEAD':
      return { ...state, leads: [action.payload, ...state.leads] }
    case 'UPDATE_LEAD':
      return { ...state, leads: state.leads.map(l => l.id === action.payload.id ? action.payload : l) }
    case 'DELETE_LEAD':
      return { ...state, leads: state.leads.filter(l => l.id !== action.payload) }

    // ── Deliverables ─────────────────────────────────────────────────────────
    case 'ADD_DELIVERABLE':
      return { ...state, deliverables: [action.payload, ...state.deliverables] }
    case 'UPDATE_DELIVERABLE':
      return { ...state, deliverables: state.deliverables.map(d => d.id === action.payload.id ? action.payload : d) }
    case 'DELETE_DELIVERABLE':
      return { ...state, deliverables: state.deliverables.filter(d => d.id !== action.payload) }

    // ── Billing ──────────────────────────────────────────────────────────────
    case 'UPDATE_BILLING_RECORD':
      return { ...state, billingRecords: state.billingRecords.map(b => b.id === action.payload.id ? action.payload : b) }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'LOAD_ACCOUNTS_START' })
    fetchAccounts()
      .then(data => dispatch({ type: 'LOAD_ACCOUNTS_SUCCESS', payload: data }))
      .catch(err => dispatch({ type: 'LOAD_ACCOUNTS_ERROR', payload: err.message }))

    dispatch({ type: 'LOAD_LEADS_START' })
    fetchLeads()
      .then(data => dispatch({ type: 'LOAD_LEADS_SUCCESS', payload: data }))
      .catch(err => dispatch({ type: 'LOAD_LEADS_ERROR', payload: err.message }))

    dispatch({ type: 'LOAD_DELIVERABLES_START' })
    fetchDeliverables()
      .then(data => dispatch({ type: 'LOAD_DELIVERABLES_SUCCESS', payload: data }))
      .catch(err => dispatch({ type: 'LOAD_DELIVERABLES_ERROR', payload: err.message }))

    dispatch({ type: 'LOAD_BILLING_START' })
    fetchBillingRecords()
      .then(data => dispatch({ type: 'LOAD_BILLING_SUCCESS', payload: data }))
      .catch(err => dispatch({ type: 'LOAD_BILLING_ERROR', payload: err.message }))
  }, [])

  const isLoading = Object.values(state.loading).some(Boolean)

  const activeMRR = state.accounts
    .filter(a => a.status !== 'churned')
    .reduce((s, a) => s + a.mrr, 0)

  const pipelineValue = state.leads
    .filter(l => !['won', 'lost'].includes(l.stage))
    .reduce((s, l) => s + l.estimatedMRR, 0)

  // ── Bound action creators exposed to consumers ──────────────────────────
  async function addAccount(fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const account = await createAccount(fields)
      dispatch({ type: 'ADD_ACCOUNT', payload: account })
      dispatch({ type: 'SAVE_SUCCESS' })
      return account
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function editAccount(id, fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const account = await updateAccount(id, fields)
      dispatch({ type: 'UPDATE_ACCOUNT', payload: account })
      dispatch({ type: 'SAVE_SUCCESS' })
      return account
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function addNote(accountId, fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const [note, activityEntry] = await Promise.all([
        createNote(accountId, fields),
        createActivityEntry(accountId, { type: 'note', description: `Note added by ${fields.author}` }),
      ])
      dispatch({ type: 'ADD_ACCOUNT_NOTE', payload: { accountId, note, activityEntry } })
      dispatch({ type: 'SAVE_SUCCESS' })
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function removeNote(accountId, noteId) {
    dispatch({ type: 'SAVE_START' })
    try {
      await deleteNote(noteId)
      dispatch({ type: 'DELETE_ACCOUNT_NOTE', payload: { accountId, noteId } })
      dispatch({ type: 'SAVE_SUCCESS' })
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function addLead(fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const lead = await createLead(fields)
      dispatch({ type: 'ADD_LEAD', payload: lead })
      dispatch({ type: 'SAVE_SUCCESS' })
      return lead
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function editLead(id, fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const lead = await updateLead(id, fields)
      dispatch({ type: 'UPDATE_LEAD', payload: lead })
      dispatch({ type: 'SAVE_SUCCESS' })
      return lead
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function removeLead(id) {
    dispatch({ type: 'SAVE_START' })
    try {
      await deleteLead(id)
      dispatch({ type: 'DELETE_LEAD', payload: id })
      dispatch({ type: 'SAVE_SUCCESS' })
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function addDeliverable(fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const deliverable = await createDeliverable(fields)
      dispatch({ type: 'ADD_DELIVERABLE', payload: deliverable })
      dispatch({ type: 'SAVE_SUCCESS' })
      return deliverable
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function editDeliverable(id, fields) {
    dispatch({ type: 'SAVE_START' })
    try {
      const deliverable = await updateDeliverable(id, fields)
      dispatch({ type: 'UPDATE_DELIVERABLE', payload: deliverable })
      dispatch({ type: 'SAVE_SUCCESS' })
      return deliverable
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function removeDeliverable(id) {
    dispatch({ type: 'SAVE_START' })
    try {
      await deleteDeliverable(id)
      dispatch({ type: 'DELETE_DELIVERABLE', payload: id })
      dispatch({ type: 'SAVE_SUCCESS' })
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  async function markBillingPaid(id) {
    dispatch({ type: 'SAVE_START' })
    try {
      const today = new Date().toISOString().slice(0, 10)
      const record = await updateBillingRecord(id, { status: 'paid', paidDate: today })
      dispatch({ type: 'UPDATE_BILLING_RECORD', payload: record })
      dispatch({ type: 'SAVE_SUCCESS' })
    } catch (err) {
      dispatch({ type: 'SAVE_ERROR', payload: err.message })
      throw err
    }
  }

  const value = {
    ...state,
    isLoading,
    activeMRR,
    pipelineValue,
    activeAccounts:     state.accounts.filter(a => a.status === 'active').length,
    onboardingAccounts: state.accounts.filter(a => a.status === 'onboarding').length,
    atRiskAccounts:     state.accounts.filter(a => a.status === 'at-risk').length,
    churnedThisYear:    state.accounts.filter(a => a.status === 'churned').length,
    // actions
    addAccount,
    editAccount,
    addNote,
    removeNote,
    addLead,
    editLead,
    removeLead,
    addDeliverable,
    editDeliverable,
    removeDeliverable,
    markBillingPaid,
    clearSaveError: () => dispatch({ type: 'CLEAR_SAVE_ERROR' }),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
