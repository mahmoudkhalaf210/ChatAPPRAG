using Microsoft.Extensions.VectorData;

namespace ChatAPP_RAG_API.Services
{
    public class IngestedChunk
    {
        private const int VectorDimension = 1536;
        private const string VectorDistanceFunction = DistanceFunction.CosineDistance;

        [VectorStoreKey]
        public required string Key { get; set; }

        [VectorStoreData(IsIndexed = true)]
        public required string DocumentId { get; set; }


        [VectorStoreData]
        public int PageNumber { get; set; }

        [VectorStoreData]
        public required string Text { get; set; }

        [VectorStoreVector(VectorDimension, DistanceFunction = VectorDistanceFunction)]
        public string? Vector => Text;


    }
}
