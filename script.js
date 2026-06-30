document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // NAVIGATION ACTIONS
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  // Change Navbar Appearance on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNavLink();
  });

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    navLinks.classList.toggle('mobile-active');
  });

  // Close Mobile Menu on Link Click
  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      navLinks.classList.remove('mobile-active');
    });
  });

  // Highlight Active Link during scroll
  const sections = document.querySelectorAll('section');
  function highlightNavLink() {
    let scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      
      if (scrollPosition >= top && scrollPosition < top + height) {
        links.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ==========================================
  // ABOUT SECTION TABS
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Update active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active panel with fade animation
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('id') === `tab-${targetTab}`) {
          panel.classList.add('active');
        }
      });
    });
  });

  // ==========================================
  // SERVICES RENDER / FILTRATION
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filterValue = button.getAttribute('data-filter');

      // Update active filter button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Show/Hide Cards
      serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hidden');
          // Trigger a micro scale entry animation
          card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ==========================================
  // INTERACTIVE ORGANOGRAM
  // ==========================================
  const nodes = document.querySelectorAll('.organogram-node');
  const organogramContainer = document.querySelector('.organogram-container');
  const placeholder = document.getElementById('panel-placeholder');
  const panelContent = document.getElementById('panel-content');
  const categoryEl = document.getElementById('node-category');
  const nameEl = document.getElementById('node-name');
  const roleTitleEl = document.getElementById('node-role-title');
  const scopeEl = document.getElementById('node-scope');
  const mottoEl = document.getElementById('node-motto');

  const roleDetails = {
    md: {
      name: "Mxolisi Trevor Mbele",
      role: "Managing Director",
      category: "Executive Leadership",
      scope: [
        "Directing enterprise systems strategy, annual growth objectives, and infrastructure development guidelines.",
        "Leveraging extensive EMEA-wide consulting insights to manage SLAs and partnership expectations.",
        "Overseeing top-tier client relationships across modern banking, mining hubs, logistics, and manufacturing plants."
      ],
      motto: "Directing next-generation ICT capabilities to deliver a distinctive, lasting competitive advantage for our clients."
    },
    am: {
      name: "Corporate Account Manager",
      role: "Client Success Division",
      category: "Account Governance",
      scope: [
        "Formulating strategic client alliances, service level indicators, and commercial business contracts.",
        "Connecting user feedback loops directly with our NOC/SOC engineers to improve response times.",
        "Managing software licenses, equipment procurement lifecycles, and user hardware optimization profiles."
      ],
      motto: "Sustaining enterprise dependencies by putting transparent client communication at the center of operations."
    },
    om: {
      name: "Operations Infrastructure Manager",
      role: "NOC & SOC Operations Director",
      category: "Engineering Delivery",
      scope: [
        "Directing the Network Operations Center (NOC) and Security Operations Center (SOC) engineering shifts.",
        "Supervising physical site fiber rollouts, structural LAN/WAN integrations, and virtualization servers.",
        "Overseeing the 24/7 ITIL-aligned Service Desk for remote client diagnostic troubleshooting."
      ],
      motto: "Validating infrastructure durability with live operations monitoring and immediate response protocols."
    },
    mm: {
      name: "Marketing & Relations Manager",
      role: "Corporate Growth Director",
      category: "Strategic Partnerships",
      scope: [
        "Expanding brand initiatives, partnership portfolios, and tech reseller credentials.",
        "Managing relations with the world's leading technology distributors and hardware vendors.",
        "Publishing technical documentations, case reviews, and digital innovation updates to stakeholders."
      ],
      motto: "Positioning our brand, engineers, and integration solutions as the core components of premium South African ICT."
    }
  };

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const selectedRole = node.getAttribute('data-role');
      const data = roleDetails[selectedRole];

      // Remove active states from all nodes
      nodes.forEach(n => n.classList.remove('active'));
      
      // Add active state to clicked node
      node.classList.add('active');

      // Update lines glow context
      organogramContainer.className = 'organogram-container'; // Reset
      if (selectedRole === 'md') {
        organogramContainer.classList.add('active-md');
      }

      // Display Sidebar Data
      if (data) {
        placeholder.classList.add('hidden');
        panelContent.classList.remove('hidden');

        // Apply temporary fade-in class for nice visual switches
        panelContent.style.animation = 'none';
        setTimeout(() => {
          panelContent.style.animation = 'fadeIn 0.4s ease forwards';
        }, 10);

        categoryEl.innerText = data.category;
        nameEl.innerText = data.name;
        roleTitleEl.innerText = data.role;
        mottoEl.innerText = data.motto;

        // Populate scope list
        scopeEl.innerHTML = '';
        data.scope.forEach(bullet => {
          const li = document.createElement('li');
          li.innerText = bullet;
          scopeEl.appendChild(li);
        });
      }
    });
  });

  // Set Managing Director as default active selection on page load
  const initialNode = document.querySelector('.organogram-node[data-role="md"]');
  if (initialNode) initialNode.click();

  // ==========================================
  // SCROLL REVEAL EFFECTS
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop tracking after visual reveal
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================
  // CONTACT FORM VALIDATION & INTERACTION
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successText = document.getElementById('form-success');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Disable button and animate state transition
    submitBtn.disabled = true;
    const btnSpan = submitBtn.querySelector('span');
    const btnIcon = submitBtn.querySelector('i');
    
    const originalText = btnSpan.innerText;
    const originalIcon = btnIcon.className;

    btnSpan.innerText = 'Transmitting...';
    btnIcon.className = 'fa-solid fa-spinner fa-spin';

    // Mock network transmission
    setTimeout(() => {
      // Re-enable states
      submitBtn.disabled = false;
      btnSpan.innerText = originalText;
      btnIcon.className = originalIcon;

      // Show success prompt
      successText.classList.remove('hidden');
      successText.style.animation = 'fadeIn 0.4s ease forwards';
      contactForm.reset();

      // Fade out success notification after 5 seconds
      setTimeout(() => {
        successText.style.animation = 'fadeOut 0.4s ease forwards';
        setTimeout(() => {
          successText.classList.add('hidden');
        }, 400);
      }, 5000);

    }, 1800);
  });

});
