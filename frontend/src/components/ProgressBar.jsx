// A bar that fills up from 0 to 100 percent. red: true paints it red
function ProgressBar({ percent, red }) {
    // Never wider than the bar itself
    const width = Math.min(100, percent);

    return (
        <div className="bar">
            <div className={red ? "fill red" : "fill"} style={{ width: `${width}%` }} />
        </div>
    );
}

export default ProgressBar;
