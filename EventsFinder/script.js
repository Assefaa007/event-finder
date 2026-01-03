/***********************************************
 * Author: Ati Ati
 * Project: Event Finder App
 * Description:
 * Connects to the Ticketmaster API to search for
 * live events by keyword (concerts, sports, comedy, etc.).
 * Displays each event’s name, date, venue, and link to tickets.
 ***********************************************/

// ========== GLOBAL VARIABLES ==========
let searchBtn
let searchInput
let resultsDiv
let loadMoreBtn

let currentKeyword = ""
let currentPage = 0
let totalPages = 0

// ========== PAGE LOADED ==========
window.addEventListener("DOMContentLoaded", eventMain)

function eventMain() {
  searchBtn = document.getElementById("searchBtn")
  searchInput = document.getElementById("searchInput")
  resultsDiv = document.getElementById("results")
  loadMoreBtn = document.getElementById("loadMoreBtn")

  searchBtn.addEventListener("click", startNewSearch)
  loadMoreBtn.addEventListener("click", loadMoreEvents)
}

// Start a brand new search (page 0)
function startNewSearch() {
  currentKeyword = searchInput.value.trim()

  if (currentKeyword === "") {
    alert("Please enter a search term!")
    return
  }

  currentPage = 0
  resultsDiv.innerHTML = "<p>Loading...</p>"
  loadMoreBtn.style.display = "none"

  searchEvents(currentKeyword, currentPage, true)
}

// Load the next page
function loadMoreEvents() {
  if (currentPage + 1 >= totalPages) return
  currentPage++
  searchEvents(currentKeyword, currentPage, false)
}

async function searchEvents(keyword, page, isNewSearch) {
  let url =
    `https://app.ticketmaster.com/discovery/v2/events.json` +
    `?keyword=${encodeURIComponent(keyword)}` +
    `&apikey=Q2eF15OVLzVRecXrWrUFjPNz3nvtz63K` +
    `&size=20&page=${page}`

  try {
    let response = await fetch(url)
    let data = await response.json()

    // No results
    if (!data._embedded || !data._embedded.events) {
      if (isNewSearch) resultsDiv.innerHTML = "<p>No events found 😕</p>"
      loadMoreBtn.style.display = "none"
      return
    }

    // Ticketmaster pagination info
    totalPages = data.page.totalPages

    // Clear only for brand-new searches
    if (isNewSearch) resultsDiv.innerHTML = ""

    // Show events
    displayEvents(data._embedded.events)

    // Show/hide Load More button
    if (currentPage + 1 < totalPages) {
      loadMoreBtn.style.display = "inline-block"
    } else {
      loadMoreBtn.style.display = "none"
    }

  } catch (error) {
    console.error(error)
    resultsDiv.innerHTML = "<p>Error fetchin
