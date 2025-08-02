async function fetchData() {
    const response = await fetch('data.json');
    return await response.json();
  }
  
  async function loadEmergencies() {
    const emergencies = await fetchData();
    const container = document.getElementById('emergency-list');
    container.innerHTML = '';
  
    emergencies.forEach(emergency => {
      const button = document.createElement('button');
      button.textContent = emergency.name;
      button.onclick = () => {
        window.location.href = `emergency.html?id=${emergency.id}`;
      };
      container.appendChild(button);
    });
  }
  
  async function loadEmergencyDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const emergencies = await fetchData();
    const emergency = emergencies.find(e => e.id === id);
  
    if (!emergency) {
      document.body.innerHTML = "<p>Emergency not found.</p>";
      return;
    }
  
    document.getElementById('emergency-name').textContent = emergency.name;
    document.getElementById('emergency-description').textContent = emergency.description;
  
    const list = document.getElementById('management-list');
    list.innerHTML = '';
    emergency.management.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      list.appendChild(li);
    });
  }