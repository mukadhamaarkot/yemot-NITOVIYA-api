module.exports = (req, res) => {
    // מודול הניתובייה שולח את נתוני השיחה ב-Query או ב-Body
    // נקבל את מספר הטלפון של המחייג ואת השלוחה הנוכחית
    const { phone, ext } = req.query;

    // ברירת מחדל: ניתוב לשלוחה 5 במערכת
    let target = "5"; 

    // דוגמה לתנאי: אם מספר הטלפון הוא של מנהל, ננתב אותו לשלוחה 100
    if (phone === "0501234567") {
        target = "100";
    }

    // בניית אובייקט ה-JSON בהתאם לדרישות של מודול routing_yemot
    const responseJson = {
        "routing_to": target,       // השלוחה או היעד אליו השיחה תועבר
        "send_billing": "true",     // האם לאשר את הניתוב מבחינת תקציב/יחידות (true/false)
        "billing_type": "regular"   // סוג החיוב
    };

    // הגדרת כותרת תגובה מסוג JSON ושליחת התשובה לשרתי ימות המשיח
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).json(responseJson);
};
