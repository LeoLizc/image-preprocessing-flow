import type { ImageFile } from '@/types/ImgageFile';
import type { ProcessedImages } from '@/types/ProcessedImages';
import type { Edge, Node } from '@xyflow/react';

function imageToBase64(image: ImageFile): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      // Remover el header "data:image/...;base64," si solo quieres los datos
      const base64Only = base64data.split(',')[1];
      resolve(base64Only);
    };
    reader.onerror = reject;
    reader.readAsDataURL(image.file);
  });
}

export async function processWorkflow(nodes: Node[], edges: Edge[], images: ImageFile[]): Promise<ProcessedImages> {

  const base64Images = await Promise.all(images.map(imageToBase64));

  const response = await fetch('http://localhost:8000/process', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      nodes,
      edges,
      images: base64Images,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to process workflow');
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data['processed_images'] as ProcessedImages;
}

/**
 * Convierte una imagen en base64 a un objeto Blob.
 * @param base64Image La cadena de imagen en base64.
 */
export function base64ToBlob(base64Image: string): Blob {
  const binaryString = window.atob(base64Image);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'image/jpeg' });
}

/**
 * Convierte una imagen en base64 a un objeto Blob.
 * @param base64Image La cadena de imagen en base64.
 * @returns Un objeto Blob que representa la imagen.
 */
export async function base64ToBlobAsync(base64Image: string): Promise<Blob> {
  const result = await fetch(`data:image/jpeg;base64,${base64Image}`);
  return await result.blob();
}