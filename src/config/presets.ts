// 预设配置文件
// 在这里配置照片路径和祝福语

/**
 * 预设照片路径
 * 将照片放在 public/photos 目录下，然后在这里添加文件名
 * 例如：'mmexport1763192902490.jpg'
 */
export const PRESET_PHOTOS = [
  '/photos/mmexport1763192902490.jpg',
  '/photos/mmexport1763104949422.jpg',
  '/photos/mmexport1763104929138.jpg',
  '/photos/mmexport1763104915063.jpg',
  '/photos/mmexport1763104785012.jpg',
  '/photos/mmexport1763104760623.jpg',
  '/photos/mmexport1763104734971.jpg',
  '/photos/mmexport1761217411225.jpg',
  '/photos/mmexport1761217407120.jpg',
  '/photos/mmexport1760882403479.jpg',
  '/photos/mmexport1759552198058.jpg',
  '/photos/mmexport1753608048023.jpg',
  // 可以继续添加更多照片，最多12张
  // '/photos/your-photo.jpg',
];

/**
 * 预设祝福语
 * 这段文字会显示在圣诞树星星上
 */
export const PRESET_BLESSING = '妹宝，圣诞节快乐呀！ 💝';

/**
 * 功能开关
 * 设置为 false 可以隐藏对应的功能
 */
export const FEATURES = {
  // 是否显示照片上传按钮
  showPhotoUpload: false,
  
  // 是否显示祝福语编辑按钮
  showTextEdit: false,
  
  // 是否使用预设照片（如果为false，则使用localStorage中的照片）
  usePresetPhotos: true,
  
  // 是否使用预设祝福语（如果为false，则使用localStorage中的祝福语）
  usePresetBlessing: true,
};

