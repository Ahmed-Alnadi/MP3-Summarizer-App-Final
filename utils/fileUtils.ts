
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // The result looks like "data:audio/mpeg;base64,....". We only need the part after the comma.
      const base64String = result.split(',')[1];
      if (base64String) {
        resolve(base64String);
      } else {
        reject(new Error("Could not read file as Base64."));
      }
    };
    reader.onerror = error => reject(error);
  });
};
