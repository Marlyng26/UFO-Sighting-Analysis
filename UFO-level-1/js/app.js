var tableData = data;
// Create function to output table
var table=d3.select("tbody")
function makeTable(data) {
    table.html("");
    data.forEach((table_row) => {
        var row = table.append("tr")
        Object.values(table_row).forEach((value) => {
            var cell = row.append("td");
            cell.text(value);
        })
    })
}

d3.select("form").on("submit", function () {
    d3.event.preventDefault();
    var date = d3.select("#datetime").property("value").trim();
    var matches = date ? tableData.filter(row => row.datetime === date) : tableData;
    makeTable(matches);
    if (!matches.length) {
        table.append("tr").append("td").attr("colspan", 7).text("No sightings for this date.");
    }
});

makeTable(tableData);
