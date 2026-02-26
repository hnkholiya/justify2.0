from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import qrcode
from PIL import Image
from io import BytesIO
import base64

app = Flask(__name__)
CORS(app)  # Allow React frontend to call API

# ─── TEMPLATES DATA ───────────────────────────────────────────────────────────
TEMPLATES = {
    "classic": {
        "name": "Classic",
        "desc": "Timeless black & white",
        "icon": "◼",
        "fill": "#000000",
        "back": "#ffffff",
        "cardBg": "linear-gradient(135deg,#141414,#2a2a2a)",
    },
    "neon": {
        "name": "Neon Pulse",
        "desc": "Electric cyan on dark",
        "icon": "⚡",
        "fill": "#00fff0",
        "back": "#050518",
        "cardBg": "linear-gradient(135deg,#050518,#0a1628)",
    },
    "fire": {
        "name": "Inferno",
        "desc": "Blazing orange & red",
        "icon": "🔥",
        "fill": "#ff4500",
        "back": "#1a0500",
        "cardBg": "linear-gradient(135deg,#1a0500,#3d0f00)",
    },
    "forest": {
        "name": "Forest",
        "desc": "Fresh nature greens",
        "icon": "🌿",
        "fill": "#1b5e20",
        "back": "#f1f8f4",
        "cardBg": "linear-gradient(135deg,#e8f5e9,#a5d6a7)",
    },
    "galaxy": {
        "name": "Galaxy",
        "desc": "Deep cosmic purple",
        "icon": "🌌",
        "fill": "#b388ff",
        "back": "#0d0221",
        "cardBg": "linear-gradient(135deg,#0d0221,#1a0533)",
    },
    "gold": {
        "name": "Gold Rush",
        "desc": "Premium luxury gold",
        "icon": "✦",
        "fill": "#d4a017",
        "back": "#1c1200",
        "cardBg": "linear-gradient(135deg,#1c1200,#3d2b00)",
    },
    "ocean": {
        "name": "Ocean",
        "desc": "Deep sea blues",
        "icon": "🌊",
        "fill": "#00b4d8",
        "back": "#03045e",
        "cardBg": "linear-gradient(135deg,#03045e,#0077b6)",
    },
    "rose": {
        "name": "Rose Gold",
        "desc": "Elegant pink luxury",
        "icon": "🌸",
        "fill": "#c2185b",
        "back": "#fff0f5",
        "cardBg": "linear-gradient(135deg,#fce4ec,#f8bbd9)",
    },
    "midnight": {
        "name": "Midnight",
        "desc": "Dark blue elegance",
        "icon": "🌙",
        "fill": "#90caf9",
        "back": "#0a0e1a",
        "cardBg": "linear-gradient(135deg,#0a0e1a,#0d1b2a)",
    },
}


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))


def make_qr(data: str, template_key: str) -> bytes:
    tmpl = TEMPLATES.get(template_key, TEMPLATES["classic"])
    fill_rgb = hex_to_rgb(tmpl["fill"])
    back_rgb = hex_to_rgb(tmpl["back"])

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=12,
        border=4,
    )
    qr.add_data(data)
    qr.make(fit=True)

    img = qr.make_image(fill_color=fill_rgb, back_color=back_rgb).convert("RGB")
    buf = BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    return buf.getvalue()


# ─── API ROUTES ───────────────────────────────────────────────────────────────

@app.route("/api/templates", methods=["GET"])
def get_templates():
    """Return all available templates."""
    return jsonify(TEMPLATES)


@app.route("/api/generate", methods=["POST"])
def generate():
    """Generate QR code. Returns base64 image or file download."""
    body = request.get_json(silent=True) or {}
    data = body.get("data", "").strip()
    template_key = body.get("template", "classic")
    download = body.get("download", False)

    if not data:
        return jsonify({"error": "Please provide text or URL."}), 400

    try:
        img_bytes = make_qr(data, template_key)

        if download:
            buf = BytesIO(img_bytes)
            return send_file(
                buf, mimetype="image/png",
                as_attachment=True,
                download_name=f"justify_qr_{template_key}.png"
            )

        b64 = base64.b64encode(img_bytes).decode("utf-8")
        return jsonify({
            "ok": True,
            "image": f"data:image/png;base64,{b64}",
            "template": template_key,
        })

    except Exception as e:
        app.logger.error(str(e))
        return jsonify({"error": str(e)}), 500


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "Justify QR API"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
