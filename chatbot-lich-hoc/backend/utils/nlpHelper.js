function detectIntent(userInput) {
    const text = userInput.toLowerCase();

    if (text.includes('thời khóa biểu') || text.includes('tkb') || text.includes('sắp xếp')) {
        return 'create_schedule';
    }
    if (text.includes('môn học') || text.includes('danh sách')) {
        return 'get_subjects';
    }
    if (text.includes('chào') || text.includes('hello') || text.includes('hi')) {
        return 'greeting';
    }
    if (text.includes('cảm ơn') || text.includes('thanks')) {
        return 'thanks';
    }

    return 'unknown';
}

function generateResponse(intent) {
    switch (intent) {
        case 'create_schedule':
            return 'Đang tạo thời khóa biểu tối ưu cho bạn...';
        case 'get_subjects':
            return 'Dưới đây là danh sách các môn học có sẵn:';
        case 'greeting':
            return 'Xin chào! Tôi là chatbot hỗ trợ sắp xếp lịch học 😊';
        case 'thanks':
            return 'Rất vui được giúp bạn! ✨';
        default:
            return 'Xin lỗi, tôi chưa hiểu yêu cầu của bạn. Bạn có thể nói rõ hơn không?';
    }
}

module.exports = { detectIntent, generateResponse };