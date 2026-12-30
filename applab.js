function onEvent(id, type, callback) {
  document.getElementById(id).addEventListener(type, callback);
}

function setScreen(id) {
  document.querySelectorAll(".screen").forEach(function (screen) {
    screen.style.display = screen.id === id ? "block" : "none";
  });
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

const memoryTables = {};

function loadTable(table) {
  try {
    return JSON.parse(localStorage.getItem("voting-app:" + table) || "[]");
  } catch (error) {
    return memoryTables[table] || [];
  }
}

function saveTable(table, records) {
  memoryTables[table] = records;
  try {
    localStorage.setItem("voting-app:" + table, JSON.stringify(records));
  } catch (error) {
  }
}

function createRecord(table, record, callback) {
  const records = loadTable(table);
  const saved = Object.assign({}, record, { id: records.length + 1 });
  records.push(saved);
  saveTable(table, records);
  setTimeout(function () { callback(saved); }, 0);
}

function readRecords(table, terms, callback) {
  const matches = loadTable(table).filter(function (record) {
    return Object.keys(terms).every(function (key) { return record[key] === terms[key]; });
  });
  setTimeout(function () { callback(matches); }, 0);
}

function drawChart(id, type, data) {
  if (type !== "pie") throw new Error("Unsupported chart type: " + type);
  const colors = ["#3366cc", "#dc3912", "#ff9900", "#109618"];
  const total = data.reduce(function (sum, d) { return sum + d.value; }, 0);
  const cx = 90, cy = 122, r = 80;
  const point = function (fraction, radius) {
    const angle = fraction * 2 * Math.PI - Math.PI / 2;
    return (cx + radius * Math.cos(angle)) + " " + (cy + radius * Math.sin(angle));
  };
  let start = 0, slices = "", legend = "";
  data.forEach(function (d, i) {
    const share = total ? d.value / total : 0;
    const color = colors[i % colors.length];
    if (share === 1) {
      slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
    } else if (share > 0) {
      slices += `<path fill="${color}" stroke="#fff" d="M${cx} ${cy} L${point(start, r)} ` +
        `A${r} ${r} 0 ${share > 0.5 ? 1 : 0} 1 ${point(start + share, r)} Z"/>`;
    }
    if (share > 0) {
      const [x, y] = (share === 1 ? cx + " " + cy : point(start + share / 2, r * 0.6)).split(" ");
      slices += `<text x="${x}" y="${y}" fill="#fff" text-anchor="middle" dominant-baseline="middle">` +
        `${Math.round(share * 1000) / 10}%</text>`;
    }
    legend += `<circle cx="192" cy="${60 + i * 22}" r="6" fill="${color}"/>` +
      `<text x="204" y="${60 + i * 22}" dominant-baseline="middle" fill="#222">${d.label}</text>`;
    start += share;
  });
  document.getElementById(id).innerHTML =
    `<svg width="275" height="245" font-size="13" role="img" aria-label="Pie chart of votes">${slices}${legend}</svg>`;
}
