var poop = 0;
var smile = 0;
onEvent("Poop:D", "click", function(event) {
  createRecord("mytable", {name:'poop'}, function(record) {
    displayResults();
  });
  console.log("Poop:D clicked!");
});
onEvent("Smiley:D", "click", function(event) {
  createRecord("mytable", {name:'smile'}, function(record) {
    displayResults();
  });
  console.log("Smiley:D clicked!");
});
function displayResults() {
  setScreen("results");
  readRecords("mytable", {}, function(records) {
    var poop = 0;
    var smile = 0;
    for (var i =0; i < records.length; i++) {
      if ((records[i]).name == "smile") {
        smile = smile + 1;
      } else {
        poop = poop + 1;
      }
    }
    setText("smile:Dlabel", "smile"   + smile);
    setText("Poop:Dlabel", "poop"  + poop);
    drawChart("chart1", "pie", [
    	({ label: "Poop:D", value: poop }),
    	({ label: "Smiley:D", value: smile })
    ]);
  });
}
onEvent("voteagain", "click", function(event) {
  setScreen("screen1");
});
