/*
Group Number: 03
Team Members:
- Eyad Ahmed Seif    (223103525)
- Ali Shaaban        (223105443)
- Abdelrahman Khaled (223102298)
- Mazen Elkraf       (23106226)
*/

/* ========== EVENT CLASS ========== */
class EventItem {
  constructor(id, name, date, location, cost, category, image, video, description) {
    this.id = id;
    this.name = name;
    this.date = date;
    this.location = location;
    this.cost = cost;
    this.category = category;
    this.image = image;
    this.video = video;
    this.description = description;
  }

  render() {
    const article = document.createElement("article");
    article.className = "event";
    article.setAttribute("data-id", this.id.toString());
    article.setAttribute("data-name", this.name.toLowerCase());
    article.setAttribute("data-location", this.location.toLowerCase());

    // التحقق من تاريخ صالح
    const isValidDate = this.isValidDateString(this.date);
    const formattedDate = isValidDate ? this.formatDate(this.date) : "Date not specified";
    const datetimeAttr = isValidDate ? `datetime="${this.date}"` : '';

    let content = `
      <h3>${this.escapeHtml(this.name)}</h3>
      <p>
        <strong>Date:</strong>
        <time ${datetimeAttr}>${formattedDate}</time>
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <strong>Location:</strong> ${this.escapeHtml(this.location)}
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <strong>Cost:</strong> ${this.escapeHtml(this.cost)}
      </p>
    `;

    if (this.image) {
      // تنظيف مسار الصورة
      const cleanImagePath = this.image.replace(/[^\w\-\/\.]/g, '');
      content += `
        <figure>
          <img src="${cleanImagePath}" alt="${this.escapeHtml(this.name)}">
          <figcaption>${this.escapeHtml(this.name)}</figcaption>
        </figure>
      `;
    }

    if (this.video) {
      // تنظيف مسار الفيديو
      const cleanVideoPath = this.video.replace(/[^\w\-\/\.]/g, '');
      content += `
        <video controls>
          <source src="${cleanVideoPath}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      `;
    }

    content += `<p>${this.escapeHtml(this.description)}</p>`;

    article.innerHTML = content;
    return article;
  }

  formatDate(dateString) {
    if (!this.isValidDateString(dateString)) {
      return dateString;
    }
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  isValidDateString(dateString) {
    if (!dateString) return false;
    
    // تحقق من تنسيق التاريخ YYYY-MM-DD
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(dateString)) return false;
    
    // تحقق من أن التاريخ صالح
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  }

  escapeHtml(text) {
    if (!text) return '';
    
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    
    return text.toString().replace(/[&<>"']/g, function(m) { 
      return map[m]; 
    });
  }
}

/* ========== EVENT MANAGER CLASS ========== */
class EventManager {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Container with id "${containerId}" not found`);
      return;
    }
    
    this.events = [];
    this.filteredEvents = [];
  }

  addEvent(eventItem) {
    if (!eventItem || !(eventItem instanceof EventItem)) {
      console.error('Invalid event item provided');
      return;
    }
    
    this.events.push(eventItem);
    this.filteredEvents = [...this.events];
    this.displayEvents(this.filteredEvents);
  }

  displayEvents(eventList) {
    if (!this.container) return;
    
    this.container.innerHTML = "";
    
    if (eventList.length === 0) {
      this.container.innerHTML = `
        <div class="no-events">
          <h3>No Events Found</h3>
          <p>Try different search terms or clear the filters.</p>
        </div>
      `;
      return;
    }
    
    eventList.forEach(event => {
      if (event && event.render) {
        try {
          const element = event.render();
          if (element && element.nodeType === Node.ELEMENT_NODE) {
            this.container.appendChild(element);
          }
        } catch (error) {
          console.error('Error rendering event:', error);
        }
      }
    });
  }

  filterEvents(searchText, locationText) {
    if (!searchText && !locationText) {
      this.filteredEvents = [...this.events];
    } else {
      this.filteredEvents = this.events.filter(event => {
        if (!event) return false;
        
        const nameMatch = searchText ? 
          event.name.toLowerCase().includes(searchText.toLowerCase()) : true;
        
        const locationMatch = locationText ? 
          event.location.toLowerCase().includes(locationText.toLowerCase()) : true;
        
        return nameMatch && locationMatch;
      });
    }
    
    this.displayEvents(this.filteredEvents);
    
    if (this.filteredEvents.length === 0 && this.container) {
      const searchInfo = document.createElement("div");
      searchInfo.className = "search-info";
      searchInfo.innerHTML = `
        <p><strong>Search Results:</strong> No events found matching your criteria.</p>
        <p>Search: "${this.escapeHtml(searchText || 'None')}" | Location: "${this.escapeHtml(locationText || 'None')}"</p>
      `;
      if (this.container.firstChild) {
        this.container.insertBefore(searchInfo, this.container.firstChild);
      } else {
        this.container.appendChild(searchInfo);
      }
    }
  }

  clearFilters() {
    const searchInput = document.getElementById("search");
    const locationInput = document.getElementById("location");
    
    if (searchInput) searchInput.value = "";
    if (locationInput) locationInput.value = "";
    
    this.filteredEvents = [...this.events];
    this.displayEvents(this.filteredEvents);
  }

  escapeHtml(text) {
    if (!text) return '';
    
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    
    return text.toString().replace(/[&<>"']/g, function(m) { 
      return map[m]; 
    });
  }
}

/* ========== INITIALIZATION (INDEX PAGE ONLY) ========== */
if (typeof document !== 'undefined') {
  document.addEventListener("DOMContentLoaded", () => {
    
    const eventManager = new EventManager("events-listing-container");
    
    if (!eventManager.container) {
      console.error('Event manager initialization failed - container not found');
      return;
    }

    // إضافة الأحداث
    const eventsData = [
      {
        id: 1,
        name: "Automotive Innovation & Car Show",
        date: "2026-03-03",
        location: "Galala, Egypt",
        cost: "1000 EGP",
        category: "technology",
        image: "pages/images/event-cars.png",
        video: "pages/videos/event-cars.mp4",
        description: "An exciting car exhibition featuring modern vehicles, classic cars, and discussions about automotive technology and future mobility."
      },
      {
        id: 2,
        name: "FC 26 Esports Tournament",
        date: "2026-02-12",
        location: "Online",
        cost: "Free",
        category: "gaming",
        image: "pages/images/event-fc26.jpg",
        video: "pages/videos/event-fc26.mp4",
        description: "An online competitive tournament focused on EA Sports FC 26, featuring ranked matches, live streaming, and prizes for top-performing players."
      },
      {
        id: 3,
        name: "Ancient Egypt History Exhibition",
        date: "2026-01-21",
        location: "Giza, Egypt",
        cost: "200 EGP",
        category: "culture",
        image: "pages/images/event-egypt.webp",
        video: null,
        description: "A cultural event exploring the history of ancient Egypt, including pharaohs, temples, hieroglyphics, and archaeological discoveries."
      },
      {
        id: 4,
        name: "Web Development Conference",
        date: "2026-01-19",
        location: "Cairo, Egypt",
        cost: "Free",
        category: "technology",
        image: "pages/images/event-webdevelopment.jpg",
        video: null,
        description: "This event brings together developers and designers to explore the latest trends in web programming and modern technologies."
      }
    ];

    eventsData.forEach(eventData => {
      const eventItem = new EventItem(
        eventData.id,
        eventData.name,
        eventData.date,
        eventData.location,
        eventData.cost,
        eventData.category,
        eventData.image,
        eventData.video,
        eventData.description
      );
      eventManager.addEvent(eventItem);
    });

    // إعداد عناصر البحث
    const searchInput = document.getElementById("search");
    const locationInput = document.getElementById("location");
    const applyFiltersBtn = document.getElementById("apply-filters");

    if (applyFiltersBtn) {
      applyFiltersBtn.addEventListener("click", () => {
        const searchText = searchInput ? searchInput.value.trim() : '';
        const locationText = locationInput ? locationInput.value.trim() : '';
        eventManager.filterEvents(searchText, locationText);
      });
    }

    if (searchInput) {
      searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
          const searchText = searchInput.value.trim();
          const locationText = locationInput ? locationInput.value.trim() : '';
          eventManager.filterEvents(searchText, locationText);
        }
      });
    }

    if (locationInput) {
      locationInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
          const searchText = searchInput ? searchInput.value.trim() : '';
          const locationText = locationInput.value.trim();
          eventManager.filterEvents(searchText, locationText);
        }
      });
    }

    // إضافة زر Clear Filters
    if (applyFiltersBtn) {
      const clearButton = document.createElement("button");
      clearButton.type = "button";
      clearButton.id = "clear-filters";
      clearButton.textContent = "Clear Filters";
      clearButton.style.backgroundColor = "#6b7280";
      clearButton.style.marginLeft = "10px";
      clearButton.style.cursor = "pointer";
      clearButton.style.padding = "8px 16px";
      clearButton.style.border = "none";
      clearButton.style.borderRadius = "4px";
      clearButton.style.color = "white";
      
      clearButton.addEventListener("click", () => {
        eventManager.clearFilters();
      });

      const form = applyFiltersBtn.closest('form') || applyFiltersBtn.parentElement;
      if (form) {
        form.insertBefore(clearButton, applyFiltersBtn.nextSibling);
      } else {
        applyFiltersBtn.insertAdjacentElement("afterend", clearButton);
      }
    }

    // إضافة الأنماط
    const style = document.createElement('style');
    style.textContent = `
      .no-events {
        text-align: center;
        padding: 3rem;
        background-color: #f8fafc;
        border-radius: 12px;
        border: 2px dashed #cbd5e1;
      }
      
      .no-events h3 {
        color: #64748b;
        margin-bottom: 1rem;
      }
      
      .search-info {
        background-color: #e0f2fe;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        border-left: 4px solid #0ea5e9;
      }
      
      .search-info p {
        margin-bottom: 0.5rem;
      }
      
      #clear-filters:hover {
        background-color: #4b5563 !important;
      }
      
      video {
        background-color: transparent !important;
        max-width: 100%;
        height: auto;
      }
      
      img {
        max-width: 100%;
        height: auto;
      }
    `;
    document.head.appendChild(style);
  });
}