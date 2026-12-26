from flask import Flask
import json
import re

app = Flask("Sentiment Analyzer")

POSITIVE_WORDS = {
    "fantastic", "great", "good", "excellent", "amazing", "awesome", "love",
    "loved", "wonderful", "helpful", "friendly", "smooth", "best", "happy",
    "recommend", "outstanding", "quick", "fast", "clean", "fair", "transparent",
    "super", "pleasant", "perfect", "impressed", "professional", "courteous"
}

NEGATIVE_WORDS = {
    "bad", "terrible", "horrible", "worst", "rude", "slow", "awful", "hate",
    "hated", "poor", "disappointed", "disappointing", "scam", "overpriced",
    "broken", "problem", "issue", "issues", "unhelpful", "unprofessional",
    "delay", "delayed", "hidden", "fraud", "never", "avoid", "dirty", "late"
}


def analyze_text(text: str) -> str:
    tokens = re.findall(r"[a-zA-Z']+", text.lower())
    pos = sum(1 for t in tokens if t in POSITIVE_WORDS)
    neg = sum(1 for t in tokens if t in NEGATIVE_WORDS)
    if pos > neg:
        return "positive"
    if neg > pos:
        return "negative"
    return "neutral"


@app.route("/")
def home():
    return "Welcome to the Sentiment Analyzer. Use /analyze/text to analyze the sentiment"


@app.route("/analyze/<path:input_txt>")
def analyze_sentiment(input_txt):
    sentiment = analyze_text(input_txt)
    res = {"sentiment": sentiment}
    return json.dumps(res)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5050, debug=False)
